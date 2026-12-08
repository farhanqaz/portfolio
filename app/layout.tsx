import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = "Muhammad Farhan Hidayat | Web3 Enthusiast & On-chain Builder";
const description =
  "Muhammad Farhan Hidayat (farhanqaz), self-taught developer building self-custodial products on NEAR, Stellar Soroban and Solana.";

export const metadata: Metadata = {
  metadataBase: new URL("https://farhanqaz-portfolio.vercel.app"),
  title,
  description,
  keywords: [
    "Muhammad Farhan Hidayat",
    "farhanqaz",
    "Web3 developer",
    "Cybersecurity Engineering",
    "NEAR",
    "Stellar Soroban",
    "Solana",
    "Rust",
    "TypeScript",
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
      className={`${geist.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-ink text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
