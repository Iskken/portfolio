import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.oneLiner}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "ML engineer",
    "machine learning",
    "quantization",
    "edge AI",
    "embedded ML",
    "TinyML",
    "quantization-aware training",
    "post-training quantization",
    "model compression",
    "robotics",
    "Python",
    "PyTorch",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | ${site.oneLiner}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.oneLiner}`,
    description: site.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased" suppressHydrationWarning>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
