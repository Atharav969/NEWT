import type { Metadata } from "next";
import { Playfair_Display, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import React from "react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "NEWT — AI Companion Robot",
  description: "The companion that learns your world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${geist.variable} ${geistMono.variable} antialiased selection:bg-black selection:text-white`}
      >
        <div id="custom-cursor"></div>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
