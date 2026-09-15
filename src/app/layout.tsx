import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter, Just_Me_Again_Down_Here, Rubik_Mono_One } from "next/font/google";
import "./globals.css";

// Closest free stand-in for the template's commercial Flux Variable: same heavy,
// rounded, wide display voice.
const display = Rubik_Mono_One({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const hand = Just_Me_Again_Down_Here({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Nudge - Premium Portfolio Template",
  description:
    "Bejaman is a product designer in Chicago who gets excited about making complicated things simple.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${inter.variable} ${dmMono.variable} ${hand.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
