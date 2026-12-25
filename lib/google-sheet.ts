"use server"; // This tells Next.js this code must ONLY run on the server

import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";

function getFormattedDate(date: Date = new Date()): string {
  // Always use Bali time (WITA), whatever timezone the server runs in (Vercel is UTC).
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((part) => part.type === type)?.value ?? "";

  // MM/dd/yyyy HH:mm:ss
  return `${get("month")}/${get("day")}/${get("year")} ${get("hour")}:${get("minute")}:${get("second")}`;
}

// Example usage:
const now = getFormattedDate();
console.log(now); // Output: "05/03/2026 21:27:35"

export async function logWhatsAppClick(
  gclid: string | null,
  wbraid: string | null,
  gbraid: string | null,
  refCode: string,
) {
  try {
    const serviceAccountAuth = new JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const doc = new GoogleSpreadsheet(
      "1zCsHHMxev7V3j498IgvYGEpfzVN02UsHKVDeRfCcqqs",
      serviceAccountAuth,
    );

    await doc.loadInfo();

    // Get the first tab/worksheet
    const sheet = doc.sheetsByIndex[0];

    // Add a new row. The keys here MUST match the headers you typed in Step 1!
    await sheet.addRow([
      refCode,
      wbraid || "No WBRAID found",
      gbraid || "No GBRAID found",
      gclid || "No GCLID found",
      "",
      "Lead yang Terkonversi",
      getFormattedDate(),
      0,
      "IDR",
      "",
      "",
      "FALSE",
    ]);

    return { success: true };
  } catch (error) {
    console.error("Failed to add row:", error);
    return { success: false };
  }
}
