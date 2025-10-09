import { siteConfig } from "@/constants/siteConfig";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateWhatsappLink() {
  return `https://wa.me/${siteConfig.whatsapp}?text=Hello%20Nyoman%20Bali%20Rental,%20I%20would%20like%20to%20ask%20about%20your%20car%20rental%20services.`;
}

export function generateCarWhatsappLink(carName: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=Hello%20Nyoman%20Bali%20Rental,%20I%20would%20like%20to%20rent%20a%20motorbike%20${carName}.`;
}
