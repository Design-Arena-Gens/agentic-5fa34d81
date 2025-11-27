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
  title: "Photography by Simo | Storytelling Through Light",
  description:
    "Photography by Simo crafts cinematic imagery for weddings, portraits, and brands across Finland. Book a session and elevate your story.",
  metadataBase: new URL("https://photographybysimo.com"),
  openGraph: {
    title: "Photography by Simo",
    description:
      "Cinematic wedding, portrait, and brand photography in Finland.",
    url: "https://photographybysimo.com",
    siteName: "Photography by Simo",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://photographybysimo.com",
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
