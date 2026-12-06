import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const fontDisplay = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const fontBody = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — Turnkey Event Production, Luxury Weddings & Corporate Summits ERP`,
  description:
    `Browse curated event packages, signature venues, bespoke decor themes, and gourmet catering menus powered directly by our ${BRAND_LOGO_TEXT} Production ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} dark`}
    >
      <body className="font-sans bg-[#09090B] text-[#FAFAFA] antialiased selection:bg-fuchsia-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
