import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter, Just_Me_Again_Down_Here } from "next/font/google";
import localFont from "next/font/local";
import Cursor from "@/components/nudge/Cursor";
import Preloader from "@/components/nudge/Preloader";
import SmoothScroll from "@/components/nudge/SmoothScroll";
import "./globals.css";

/* A plain blocking script in <head> (next/script would defer it past first
   paint), so the page is hidden for the boot sequence instead of flashing and
   then hiding. Without JS, or with reduced motion, nothing happens and the site
   renders straight away. A reload in the same session skips the boot and lands
   on the finished hero. */
const BOOT = `try{if(sessionStorage.getItem('intro-seen'))document.documentElement.dataset.seen='1';else if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.dataset.boot='1'}catch(e){}`;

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
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        {children}
        <Preloader />
        <Cursor />
        <SmoothScroll />
      </body>
    </html>
  );
}
