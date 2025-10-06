import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PrimaryButton from "@/components/button";
import TestimonialCard from "@/components/testimonialCard";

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
        {children}
        <TestimonialCard
          name="John Doe"
          rating={5}
          role="Verified Buyer"
          testimonial="This is a fantastic service! Highly recommend to anyone looking for a rental."
        />
      </body>
    </html>
  );
}
