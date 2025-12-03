import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "AquaPulse Pro | Intelligent Water Pump Systems",
  description:
    "Experience the next generation of water management with AquaPulse Pro—energy-efficient, IoT-enabled pump solutions for residential, agricultural, and industrial applications."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-slate-950">
      <body className={`${plusJakarta.className} antialiased bg-slate-950`}>
        {children}
      </body>
    </html>
  );
}
