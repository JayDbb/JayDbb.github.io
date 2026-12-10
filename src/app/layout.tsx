import type { Metadata } from "next";
import { Caveat, Instrument_Serif, Inter } from "next/font/google";
import { HoverRingRandomizer } from "@/components/HoverRingRandomizer";
import { site } from "@/content/site";
import "./globals.css";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  metadataBase: new URL("https://justiin-me.vercel.app"),
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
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
      className={`${instrument.variable} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-paper font-sans text-ink">
        <HoverRingRandomizer />
        {children}
      </body>
    </html>
  );
}
