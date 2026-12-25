"use client";

import { useSearchParams } from "next/navigation";
import { Slot } from "@radix-ui/react-slot"; // Import Slot
import { logWhatsAppClick } from "@/lib/google-sheet";
import { generateWhatsappLink } from "@/lib/utils";

export default function WhatsappWrapper({
  children,
  cars,
  asChild = false, // Add the asChild prop
}: Readonly<{
  children: React.ReactNode;
  cars?: string;
  asChild?: boolean;
}>) {
  const searchParams = useSearchParams();
  function generateRefCode() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";

    let randomLetters = "";
    for (let i = 0; i < 3; i++) {
      randomLetters += letters.charAt(
        Math.floor(Math.random() * letters.length),
      );
    }

    let randomNumbers = "";
    for (let i = 0; i < 3; i++) {
      randomNumbers += numbers.charAt(
        Math.floor(Math.random() * numbers.length),
      );
    }

    return `${randomLetters}-${randomNumbers}`;
  }

  // Example Output: "KPL-892"

  const handleWhatsAppClick = async () => {
    const gclid = searchParams.get("gclid");
    const wbraid = searchParams.get("wbraid");
    const gbraid = searchParams.get("gbraid");
    const refCode = generateRefCode();
    const isAds = Boolean(gclid || wbraid || gbraid);

    logWhatsAppClick(gclid, wbraid, gbraid, refCode);

    window.dataLayer = window.dataLayer || [];
    window.open(generateWhatsappLink(cars, refCode, isAds), "_blank");
    window.dataLayer.push({
      event: "window_opened",
      opened_url: "https://wa.me",
    });
  };

  // If asChild is true, use Radix's <Slot>. Otherwise, use a standard <button>
  const Component = asChild ? Slot : "button";

  return <Component onClick={handleWhatsAppClick}>{children}</Component>;
}
