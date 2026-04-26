export const API_BASE = "/api";

async function request<T>(
  path: string,
  init?: RequestInit & { json?: unknown },
): Promise<T> {
  const headers = new Headers(init?.headers);
  let body = init?.body;
  if (init?.json !== undefined) {
    headers.set("Content-Type", "application/json");
    headers.set("Accept", "application/json");
    body = JSON.stringify(init.json);
  } else if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers, body });
  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }
  if (!res.ok) {
    const msg =
      (data && typeof data === "object" && "error" in data
        ? (data as { error: string }).error
        : null) || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data as T;
}

export type DeliveryZone = {
  id: string;
  name: string;
  fee: number;
  eta: string;
};

export type ApiOrderItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

export type ApiOrder = {
  id: string;
  customer: { name: string; phone: string; email?: string };
  delivery: {
    zoneId: string;
    zoneName: string;
    fee: number;
    eta: string;
    address: string;
    notes?: string;
  };
  items: ApiOrderItem[];
  subtotal: number;
  total: number;
  status:
    | "pending"
    | "awaiting_payment"
    | "paid"
    | "failed"
    | "cancelled";
  paymentMethod: "mpesa" | "whatsapp";
  mpesa?: {
    checkoutRequestId?: string;
    receiptNumber?: string;
    resultCode?: number;
    resultDesc?: string;
  };
  createdAt: number;
  updatedAt: number;
};

export type CreateOrderResponse = {
  order: ApiOrder;
  whatsappUrl: string;
  mpesa: { configured: boolean; stkPushSent: boolean; error?: string };
};

export type GetOrderResponse = { order: ApiOrder; whatsappUrl: string };

export const api = {
  getDeliveryZones: () =>
    request<{ zones: DeliveryZone[] }>("/delivery-zones"),
  createOrder: (input: {
    customer: { name: string; phone: string; email?: string };
    delivery: { zoneId: string; address: string; notes?: string };
    items: ApiOrderItem[];
    paymentMethod: "mpesa" | "whatsapp";
    paymentPhone?: string;
  }) => request<CreateOrderResponse>("/orders", { method: "POST", json: input }),
  getOrder: (id: string) => request<GetOrderResponse>(`/orders/${id}`),
};
