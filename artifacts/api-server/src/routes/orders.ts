import { Router, type IRouter, type Request } from "express";
import {
  createOrder,
  getOrder,
  listOrders,
  updateOrder,
} from "../lib/store";
import { findZone } from "../lib/business";
import {
  initiateStkPush,
  isMpesaConfigured,
  isValidKenyanPhone,
  normalizePhone,
} from "../lib/mpesa";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { getRequestUser } from "../lib/auth";
import { emitOrderEvent } from "../lib/events";

const router: IRouter = Router();

function publicBaseUrl(req: Request): string {
  const envUrl = process.env["PUBLIC_BASE_URL"];
  if (envUrl) return envUrl.replace(/\/+$/, "");
  const dev = process.env["REPLIT_DEV_DOMAIN"];
  if (dev) return `https://${dev}`;
  const proto = (req.headers["x-forwarded-proto"] as string) || req.protocol;
  const host = (req.headers["x-forwarded-host"] as string) || req.get("host");
  return `${proto}://${host}`;
}

type CreateOrderBody = {
  customer?: { name?: string; phone?: string; email?: string };
  delivery?: { zoneId?: string; address?: string; notes?: string };
  items?: Array<{
    productId?: number;
    name?: string;
    price?: number;
    quantity?: number;
    image?: string;
  }>;
  paymentMethod?: "mpesa" | "whatsapp";
  paymentPhone?: string;
};

router.post("/orders", async (req, res) => {
  const body = req.body as CreateOrderBody;

  // ---- Validation
  const name = body.customer?.name?.trim();
  const phone = body.customer?.phone?.trim();
  if (!name || name.length < 2) {
    return res.status(400).json({ error: "Customer name is required" });
  }
  if (!phone || phone.length < 7) {
    return res.status(400).json({ error: "Customer phone is required" });
  }

  const zone = findZone(body.delivery?.zoneId || "");
  if (!zone) {
    return res.status(400).json({ error: "Invalid delivery zone" });
  }
  const address = body.delivery?.address?.trim();
  if (zone.id !== "pickup" && (!address || address.length < 3)) {
    return res
      .status(400)
      .json({ error: "Delivery address is required for this zone" });
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  const items = body.items.map((it) => ({
    productId: Number(it.productId ?? 0),
    name: String(it.name ?? "Item"),
    price: Number(it.price ?? 0),
    quantity: Math.max(1, Math.floor(Number(it.quantity ?? 1))),
    image: it.image ? String(it.image) : undefined,
  }));

  for (const it of items) {
    if (!Number.isFinite(it.price) || it.price < 0) {
      return res.status(400).json({ error: `Invalid price for ${it.name}` });
    }
  }

  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const total = subtotal + zone.fee;

  const paymentMethod: "mpesa" | "whatsapp" =
    body.paymentMethod === "whatsapp" ? "whatsapp" : "mpesa";

  const paymentPhone = body.paymentPhone || phone;
  if (paymentMethod === "mpesa" && !isValidKenyanPhone(paymentPhone)) {
    return res.status(400).json({
      error:
        "Please provide a valid Kenyan M-Pesa phone number (e.g. 0712345678).",
    });
  }

  const authUser = getRequestUser(req);

  // ---- Persist order
  const order = createOrder({
    customer: {
      name,
      phone,
      email:
        body.customer?.email?.trim() ||
        authUser?.email ||
        undefined,
    },
    delivery: {
      zoneId: zone.id,
      zoneName: zone.name,
      fee: zone.fee,
      eta: zone.eta,
      address: zone.id === "pickup" ? "Pickup at shop" : address!,
      notes: body.delivery?.notes?.trim() || undefined,
    },
    items,
    subtotal,
    total,
    paymentMethod,
    status: paymentMethod === "mpesa" ? "awaiting_payment" : "pending",
  });

  // ---- Trigger M-Pesa STK Push if configured
  let stkPushSent = false;
  let stkError: string | undefined;
  if (paymentMethod === "mpesa" && isMpesaConfigured()) {
    try {
      const callbackUrl = `${publicBaseUrl(req)}/api/mpesa/callback?orderId=${order.id}`;
      const result = await initiateStkPush({
        phone: normalizePhone(paymentPhone),
        amount: total,
        accountRef: `DL${order.id.slice(-6)}`,
        description: "Dreamline",
        callbackUrl,
      });

      if (result.ResponseCode === "0" && result.CheckoutRequestID) {
        updateOrder(order.id, {
          mpesa: {
            checkoutRequestId: result.CheckoutRequestID,
            merchantRequestId: result.MerchantRequestID,
          },
        });
        stkPushSent = true;
      } else {
        stkError =
          result.errorMessage ||
          result.ResponseDescription ||
          "STK push failed";
      }
    } catch (e) {
      stkError = e instanceof Error ? e.message : "STK push request failed";
    }
  }

  const finalOrder = getOrder(order.id)!;
  const whatsappUrl = buildWhatsAppUrl(finalOrder);

  emitOrderEvent({ type: "order.created", order: finalOrder, at: Date.now() });

  res.json({
    order: finalOrder,
    whatsappUrl,
    mpesa: {
      configured: isMpesaConfigured(),
      stkPushSent,
      error: stkError,
    },
  });
});

router.get("/orders/:id", (req, res) => {
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  const whatsappUrl = buildWhatsAppUrl(order);
  res.json({ order, whatsappUrl });
});

router.get("/orders", (_req, res) => {
  res.json({ orders: listOrders() });
});

export default router;
