const MPESA_BASE_URL =
  process.env["MPESA_ENV"] === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";

const SHORTCODE = process.env["MPESA_SHORTCODE"] || "400200";
const ACCOUNT_NUMBER = process.env["MPESA_ACCOUNT_NUMBER"] || "1139754";

export const MPESA_CONFIG = {
  shortcode: SHORTCODE,
  accountNumber: ACCOUNT_NUMBER,
  env: process.env["MPESA_ENV"] === "production" ? "production" : "sandbox",
};

export function isMpesaConfigured(): boolean {
  return Boolean(
    process.env["MPESA_CONSUMER_KEY"] &&
      process.env["MPESA_CONSUMER_SECRET"] &&
      process.env["MPESA_PASSKEY"],
  );
}

export function normalizePhone(input: string): string {
  const digits = (input || "").replace(/\D/g, "");
  if (digits.startsWith("254")) return digits;
  if (digits.startsWith("0")) return "254" + digits.slice(1);
  if (digits.length === 9) return "254" + digits;
  return digits;
}

export function isValidKenyanPhone(input: string): boolean {
  const phone = normalizePhone(input);
  return /^254[17]\d{8}$/.test(phone);
}

async function getAccessToken(): Promise<string> {
  const key = process.env["MPESA_CONSUMER_KEY"]!;
  const secret = process.env["MPESA_CONSUMER_SECRET"]!;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(
    `${MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } },
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`M-Pesa OAuth failed (${res.status}): ${text}`);
  }
  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("No access_token in OAuth response");
  return data.access_token;
}

function timestamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

export type StkPushParams = {
  phone: string;
  amount: number;
  accountRef: string;
  description: string;
  callbackUrl: string;
};

export type StkPushResult = {
  MerchantRequestID?: string;
  CheckoutRequestID?: string;
  ResponseCode?: string;
  ResponseDescription?: string;
  CustomerMessage?: string;
  errorCode?: string;
  errorMessage?: string;
};

export async function initiateStkPush(
  params: StkPushParams,
): Promise<StkPushResult> {
  const passkey = process.env["MPESA_PASSKEY"]!;
  const ts = timestamp();
  const password = Buffer.from(`${SHORTCODE}${passkey}${ts}`).toString("base64");
  const phone = normalizePhone(params.phone);

  const body = {
    BusinessShortCode: SHORTCODE,
    Password: password,
    Timestamp: ts,
    TransactionType: "CustomerPayBillOnline",
    Amount: Math.max(1, Math.round(params.amount)),
    PartyA: phone,
    PartyB: SHORTCODE,
    PhoneNumber: phone,
    CallBackURL: params.callbackUrl,
    AccountReference: params.accountRef.slice(0, 12),
    TransactionDesc: params.description.slice(0, 13),
  };

  const token = await getAccessToken();
  const res = await fetch(`${MPESA_BASE_URL}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return (await res.json()) as StkPushResult;
}
