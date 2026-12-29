import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-inter",
});

const BASE_URL = "https://veda-advisors.vercel.app";
const OG_IMAGE = `${BASE_URL}/images/MAIN%20-%20Full%20Logo%20Veda%20full%20logo%20with%20Slate%20Teak%20BG.png`;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Veda Advisors — B2B, KAM and Corporate Sales Consulting",
    template: "%s | Veda Advisors",
  },
  description:
    "Veda Advisors: B2B, key account management and corporate sales consulting by Rajat Agarwal. Stage 0 assessment is free.",
  keywords: [
    "B2B sales consulting",
    "key account management",
    "KAM consulting",
    "corporate sales consulting",
    "Rajat Sir",
    "Rajat Rajkamal Agarwal",
    "Veda Advisors",
    "Rajat Agarwal",
  ],
  authors: [{ name: "Rajat Rajkamal Agarwal" }],
  creator: "Rajat Rajkamal Agarwal",
  publisher: "Veda Advisors",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/images/MAIN%20-%20Short%20Logo%20Veda%20logo%20Slate%20Teak%20BG.png",
    apple: "/images/MAIN%20-%20Short%20Logo%20Veda%20logo%20Slate%20Teak%20BG.png",
  },
  openGraph: {
    type: "website",
    siteName: "Veda Advisors",
    title: "Veda Advisors — B2B, KAM and Corporate Sales Consulting",
    description:
      "Veda Advisors: B2B, key account management and corporate sales consulting by Rajat Agarwal. Stage 0 assessment is free.",
    url: BASE_URL,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Veda Advisors — B2B, KAM and Corporate Sales Consulting" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veda Advisors — B2B, KAM and Corporate Sales Consulting",
    description: "Veda Advisors: B2B, key account management and corporate sales consulting by Rajat Agarwal.",
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable} style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
