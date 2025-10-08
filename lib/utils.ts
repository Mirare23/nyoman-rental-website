import { siteConfig } from "@/constants/siteConfig";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateWhatsappLink() {
  return `https://wa.me/${siteConfig.whatsapp}?text=Halo%20Nyoman%20Bali%20Rental,%20saya%20ingin%20bertanya%20tentang%20layanan%20rental%20mobil.`;
}

export function generateCarWhatsappLink(carName: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=Halo%20Nyoman%20Bali%20Rental,%20saya%20ingin%20menyewa%20motor%20${carName}.`;
}
