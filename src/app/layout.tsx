import type { Metadata, Viewport } from "next";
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
  title: "IEDC RIT Kottayam — Innovation & Entrepreneurship Development Centre",
  description:
    "IEDC RIT empowers student builders, developers, and creators to turn ideas into startups and prototypes at Rajiv Gandhi Institute of Technology, Kottayam. Supported by Kerala Startup Mission (KSUM).",
  keywords: [
    "IEDC RIT",
    "RIT Kottayam",
    "Kerala Startup Mission",
    "KSUM",
    "IEDC Kerala",
    "Student Startups",
    "Incubators Kerala",
    "Pampady",
    "Rajiv Gandhi Institute of Technology",
    "Engineering Entrepreneurship",
    "HackFit",
    "MakerSpace RIT"
  ],
  authors: [{ name: "IEDC RIT Tech Team" }],
  openGraph: {
    title: "IEDC RIT Kottayam — Innovation & Entrepreneurship Development Centre",
    description:
      "IEDC RIT empowers student builders, developers, and creators to turn ideas into startups and prototypes at Rajiv Gandhi Institute of Technology, Kottayam.",
    url: "https://iedc.rit.ac.in",
    siteName: "IEDC RIT",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IEDC RIT Kottayam — Innovation & Entrepreneurship Development Centre",
    description:
      "IEDC RIT empowers student builders, developers, and creators to turn ideas into startups and prototypes at Rajiv Gandhi Institute of Technology, Kottayam.",
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
