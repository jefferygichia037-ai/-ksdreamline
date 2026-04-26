import type { Order } from "./store";
import { BUSINESS } from "./business";

export function buildWhatsAppMessage(order: Order): string {
  const lines: string[] = [];
  lines.push(`Hello *${BUSINESS.name}* — I would like to confirm my order.`);
  lines.push("");
  lines.push(`*Order ID:* ${order.id}`);
  lines.push(`*Customer:* ${order.customer.name}`);
  lines.push(`*Phone:* ${order.customer.phone}`);
  if (order.customer.email) lines.push(`*Email:* ${order.customer.email}`);
  lines.push("");
  lines.push("*Items:*");
  for (const it of order.items) {
    lines.push(
      `• ${it.name} × ${it.quantity} — KES ${(it.price * it.quantity).toLocaleString()}`,
    );
  }
  lines.push("");
  lines.push(`*Subtotal:* KES ${order.subtotal.toLocaleString()}`);
  lines.push(
    `*Delivery (${order.delivery.zoneName}):* KES ${order.delivery.fee.toLocaleString()}`,
  );
  lines.push(`*Total:* KES ${order.total.toLocaleString()}`);
  lines.push("");
  lines.push(`*Delivery address:* ${order.delivery.address}`);
  if (order.delivery.notes) lines.push(`*Notes:* ${order.delivery.notes}`);
  lines.push(`*ETA:* ${order.delivery.eta}`);
  lines.push("");
  if (order.paymentMethod === "mpesa") {
    if (order.status === "paid" && order.mpesa?.receiptNumber) {
      lines.push(`*Payment:* M-Pesa — PAID ✅`);
      lines.push(`*M-Pesa Receipt:* ${order.mpesa.receiptNumber}`);
    } else {
      lines.push(`*Payment:* M-Pesa Paybill ${BUSINESS.paybill}`);
      lines.push(`*Account:* ${BUSINESS.accountNumber}`);
      lines.push(`*Status:* Awaiting payment confirmation`);
    }
  } else {
    lines.push(`*Payment:* To be confirmed via WhatsApp`);
  }
  lines.push("");
  lines.push("Please confirm and proceed. Thank you!");
  return lines.join("\n");
}

export function buildWhatsAppUrl(order: Order): string {
  const message = buildWhatsAppMessage(order);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
