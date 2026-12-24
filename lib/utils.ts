import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateWhatsappLink(
  cars?: string,
  refCode?: string,
  isAds: boolean = false,
) {
  const phoneNumber = "628558766674"; // Ganti dengan nomor WhatsApp tujuan
  const ref = `${refCode || "No Refcode"}${isAds ? " - Ads" : ""}`;
  const message = cars
    ? `Refcode: ${ref} (Please dont delete this) \n\n Halo Nyoman Rental, Im Intersted in: ${cars}`
    : `Refcode: ${ref} (Please dont delete this) \n\n Halo Nyoman Rental, Im Intersted in your services.`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
