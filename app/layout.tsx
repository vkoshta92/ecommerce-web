import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DTack Ecommerce",
  description: "A modern full-stack ecommerce store built with Next.js, MongoDB, and Stripe.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
