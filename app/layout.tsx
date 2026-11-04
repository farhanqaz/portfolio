import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const title = "Muhammad Farhan Hidayat — Web3 Enthusiast & On-chain Builder";
const description =
  "Muhammad Farhan Hidayat (farhanqaz) — self-taught developer shipping self-custodial products on Stellar Soroban and Solana.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Muhammad Farhan Hidayat",
    "farhanqaz",
    "Web3 developer",
    "Cybersecurity Engineering",
    "Stellar Soroban",
    "Solana",
    "Rust",
    "TypeScript",
    "Next.js",
    "on-chain builder",
    "portfolio",
  ],
  authors: [{ name: "Muhammad Farhan Hidayat" }],
  creator: "Muhammad Farhan Hidayat",
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Muhammad Farhan Hidayat",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        {/* Show scroll-reveal content if JavaScript is unavailable. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
