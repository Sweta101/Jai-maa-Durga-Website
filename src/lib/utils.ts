import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function whatsappLink(
  phone: string,
  message?: string,
  countryCode = "91",
) {
  const digits = phone.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${countryCode}${digits}${text}`;
}

export function telLink(phone: string, countryCode = "91") {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${countryCode}${digits}`;
}

export function formatPhone(phone: string, countryCode = "91") {
  const digits = phone.replace(/\D/g, "");
  return `+${countryCode} ${digits}`;
}
