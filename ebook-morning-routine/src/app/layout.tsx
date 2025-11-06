import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MOVERS Morning Routine Ebook",
  description:
    "A 15-page interactive ebook distilling Dr. Sweta Adatia's neuroscience-backed morning routine from Raj Shamani Clips.",
  metadataBase: new URL("https://agentic-d9e9c517.vercel.app"),
  openGraph: {
    title: "MOVERS Morning Routine Ebook",
    description:
      "Interactive, web-ready ebook inspired by Dr. Sweta Adatia's MOVERS framework.",
    url: "https://agentic-d9e9c517.vercel.app",
    siteName: "MOVERS Morning Routine Ebook",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MOVERS Morning Routine Ebook",
    description:
      "Translate Dr. Sweta Adatia's neuroscience insights into a 15-page morning routine playbook.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
