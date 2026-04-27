import { EventEmitter } from "node:events";
import type { Order } from "./store";

export type OrderEvent =
  | { type: "order.created"; order: Order; at: number }
  | { type: "order.updated"; order: Order; at: number }
  | { type: "order.paid"; order: Order; at: number };

class TypedBus extends EventEmitter {}

export const bus = new TypedBus();

export function emitOrderEvent(ev: OrderEvent): void {
  bus.emit("order", ev);
}
