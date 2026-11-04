import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Muhammad Farhan Hidayat (farhanqaz) — Cyber Security Engineering student and on-chain builder shipping trustless finance on Stellar Soroban and Solana.";

export const metadata: Metadata = {
  title:
    "Muhammad Farhan Hidayat — Cyber Security & On-chain Builder",
  description,
  keywords: [
    "Muhammad Farhan Hidayat",
    "farhanqaz",
    "Cyber Security Engineering",
    "Rekayasa Keamanan Siber",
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
    title:
      "Muhammad Farhan Hidayat — Cyber Security & On-chain Builder",
    description,
    siteName: "Muhammad Farhan Hidayat",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Muhammad Farhan Hidayat — Cyber Security & On-chain Builder",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-fg focus:ring-2 focus:ring-accent"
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
