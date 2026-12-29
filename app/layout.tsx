import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar2";
import Footer from "@/components/footer";
import WhatsappButton from "@/components/WhatsappButton";
import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nyoman Bali Rental",
  description: "A rental website for Nyoman Bali",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense>
          <Navbar />
          {children}
          <Footer />
          <WhatsappButton />
          <GoogleTagManager gtmId="GTM-NWQR77N9" />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
