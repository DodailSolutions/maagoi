import type { Metadata } from "next";
import localFont from "next/font/local";
import "../(frontend)/globals.css";

const inter = localFont({
  src: "../(frontend)/fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const jakarta = localFont({
  src: "../(frontend)/fonts/PlusJakartaSans.woff2",
  variable: "--font-jakarta",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  title: "Maagoi Team Portal | Internal Chat & Customer Handoffs",
  robots: { index: false, follow: false },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-ivory-100 text-ink-900">{children}</body>
    </html>
  );
}
