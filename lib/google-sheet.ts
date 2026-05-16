"use server"; // This tells Next.js this code must ONLY run on the server

import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";

function getFormattedDate(date: Date = new Date()): string {
  // Helper function to add a leading zero.
  // We type 'num' as a number and explicitly return a string.
  const pad = (num: number): string => (num < 10 ? "0" + num : String(num));

  // Date parts
  const MM = pad(date.getMonth() + 1); // JavaScript months are 0-indexed
  const dd = pad(date.getDate());
  const yyyy = date.getFullYear();

  // Time parts
  const HH = pad(date.getHours());
  const mm = pad(date.getMinutes());
  const ss = pad(date.getSeconds());

  // Combine them into the exact format requested
  return `${MM}/${dd}/${yyyy} ${HH}:${mm}:${ss}`;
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
