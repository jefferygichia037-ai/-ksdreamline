export const BUSINESS = {
  name: "Dreamline Cosmetics",
  whatsappNumber: "254748750338",
  whatsappDisplay: "+254 748 750 338",
  phoneDisplay: "0748 750 338",
  instagram: "@ks_dreamline",
  instagramUrl: "https://instagram.com/ks_dreamline",
  tiktok: "@bestskincareinkenya",
  tiktokUrl: "https://www.tiktok.com/@bestskincareinkenya",
  address: {
    line1: "Muindi Mbingu Street, Opposite City Market",
    line2: "Shop No. E6",
    city: "Nairobi, Kenya",
  },
  paybill: "400200",
  accountNumber: "1139754",
  currency: "KES",
};

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function formatKES(amount: number): string {
  return `KES ${Math.round(amount).toLocaleString()}`;
}
