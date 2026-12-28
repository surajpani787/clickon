import type { Currency } from "@/types";

export function formatPrice(
  amountINR: number,
  amountUSD: number,
  currency: Currency
): string {
  if (currency === "INR") {
    if (amountINR >= 100000) {
      const lakhs = (amountINR / 100000).toFixed(amountINR % 100000 === 0 ? 0 : 1);
      return `₹${lakhs}L`;
    }
    return `₹${amountINR.toLocaleString("en-IN")}`;
  }
  return `$${amountUSD.toLocaleString("en-US")}`;
}

export function maskPhone(phone: string): string {
  const trimmed = phone.trim();
  const prefix = trimmed.slice(0, 4);
  return `${prefix} ••••• •••••`;
}

export function maskEmail(email: string): string {
  const [, domain] = email.split("@");
  const domainPart = domain ? domain.split(".")[1] || "com" : "com";
  return `••••••@••••.${domainPart}`;
}

export function maskHandle(handle: string): string {
  return `${handle.slice(0, 2)}••••••`;
}
