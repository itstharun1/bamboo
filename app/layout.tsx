import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bamboo Paradise Cafe & Restaurant",
  description:
    "Luxury nature-inspired dining in Keeranatham, Coimbatore with cinematic visuals and premium hospitality."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-ink text-cream antialiased">{children}</body>
    </html>
  );
}
