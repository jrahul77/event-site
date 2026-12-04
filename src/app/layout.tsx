import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "thrumble.event — Turnkey Event Production, Luxury Weddings & Corporate Summits ERP",
  description: "Browse curated event packages, signature venues, bespoke decor themes, and gourmet catering menus powered directly by our thrumble.event Production ERP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontSans.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
