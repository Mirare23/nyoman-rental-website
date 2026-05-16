import { siteConfig } from "@/constants/siteConfig";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateWhatsappLink(cars?: string, refCode?: string) {
  const phoneNumber = "628558766674"; // Ganti dengan nomor WhatsApp tujuan
  const message = cars
    ? `Refcode: ${refCode || "No Refcode"} (Please dont delete this) \n\n Halo Nyoman Rental, Im Intersted in: ${cars}`
    : `Refcode: ${refCode || "No Refcode"} (Please dont delete this) \n\n Halo Nyoman Rental, Im Intersted in your services.`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
