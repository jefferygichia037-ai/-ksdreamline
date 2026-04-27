import { Router, type IRouter } from "express";
import {
  findOrderByCheckoutRequest,
  getOrder,
  updateOrder,
  type OrderStatus,
} from "../lib/store";
import { logger } from "../lib/logger";
import { emitOrderEvent } from "../lib/events";

const router: IRouter = Router();

type CallbackBody = {
  Body?: {
    stkCallback?: {
      MerchantRequestID?: string;
      CheckoutRequestID?: string;
      ResultCode?: number;
      ResultDesc?: string;
      CallbackMetadata?: {
        Item?: Array<{ Name: string; Value?: string | number }>;
      };
    };
  };
};

router.post("/mpesa/callback", (req, res) => {
  const body = req.body as CallbackBody;
  const cb = body?.Body?.stkCallback;
  logger.info({ callback: cb }, "M-Pesa callback received");

  if (!cb || !cb.CheckoutRequestID) {
    return res.json({ ResultCode: 0, ResultDesc: "Accepted" });
  }

  const orderIdParam =
    (req.query["orderId"] as string | undefined) || undefined;
  const order =
    (orderIdParam && getOrder(orderIdParam)) ||
    findOrderByCheckoutRequest(cb.CheckoutRequestID);

  if (!order) {
    logger.warn(
      { checkoutRequestId: cb.CheckoutRequestID },
      "M-Pesa callback for unknown order",
    );
    return res.json({ ResultCode: 0, ResultDesc: "Accepted" });
  }

  const items = cb.CallbackMetadata?.Item || [];
  const get = (n: string) => items.find((i) => i.Name === n)?.Value;
  const receiptNumber = get("MpesaReceiptNumber") as string | undefined;
  const transactionDate = get("TransactionDate") as number | undefined;

  const status: OrderStatus = cb.ResultCode === 0 ? "paid" : "failed";

  const updated = updateOrder(order.id, {
    status,
    mpesa: {
      ...(order.mpesa || {}),
      checkoutRequestId: cb.CheckoutRequestID,
      merchantRequestId: cb.MerchantRequestID,
      resultCode: cb.ResultCode,
      resultDesc: cb.ResultDesc,
      receiptNumber,
      paidAt: transactionDate ? Date.now() : undefined,
    },
  });

  if (updated) {
    emitOrderEvent({
      type: status === "paid" ? "order.paid" : "order.updated",
      order: updated,
      at: Date.now(),
    });
  }

  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
});

export default router;
