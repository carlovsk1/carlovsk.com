import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter, Just_Me_Again_Down_Here } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import Cursor from "@/components/nudge/Cursor";
import Preloader from "@/components/nudge/Preloader";
import "./globals.css";

/* Runs before first paint so the page is hidden for the boot sequence instead of
   flashing and then hiding. Without JS, or with reduced motion, nothing happens
   and the site renders straight away. */
const BOOT = `try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.dataset.boot='1'}catch(e){}`;

// Closest free stand-in for the template's commercial Flux Variable: rounded,
// modular, techno caps. Technor by ITF, free under the Fontshare license.
const display = localFont({
  src: "./fonts/Technor-Black.woff2",
  variable: "--font-display-face",
  weight: "900",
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
  metadataBase: new URL("https://carlovsk.com"),
  title: "Carlovsk - Product Engineer",
  description:
    "Product engineer building SaaS end to end. Seven years shipping with Bubble, Supabase, n8n and Next.js, picking the right tool by what each problem needs.",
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
      // The boot script sets data-boot before React hydrates.
      suppressHydrationWarning
      className={`${display.variable} ${inter.variable} ${dmMono.variable} ${hand.variable} antialiased`}
    >
      <body>
        <Script id="boot" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: BOOT }} />
        {children}
        <Preloader />
        <Cursor />
      </body>
    </html>
  );
}
