import type { Metadata } from "next";
import { Syne, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Laidi Mohammed — Cybersecurity & Full-Stack Developer",
  description:
    "Cybersecurity student at University of Oran 1 Ahmed Ben Bella. Founder of Mobtakar — student collaboration platform. Building secure, fast web experiences.",
  metadataBase: new URL("https://laidimohammed.dev"),
  openGraph: {
    title: "Laidi Mohammed — Developer",
    description: "Cybersecurity student & founder of Mobtakar. Selected works 2024—2026.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${syne.variable} ${instrument.variable} ${mono.variable} h-full`}>
      <body className="min-h-full bg-bg text-fg antialiased">
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
