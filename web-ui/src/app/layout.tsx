import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "react"
import "./globals.css";
import "../../Providers"
import "../shared/components/layout/Navbar"
import "../shared/components/layout/Sidebar"
import "../shared/components/layout/LayoutContent"
import "../shared/components/layout/DeprecationBanner"
import "@/components/ui/toaster"
import { LayoutLoaderView } from './LayoutLoaderView'
import { RootLayoutView } from './RootLayoutView'

// Space Grotesk as primary font (similar to Regola Pro - geometric sans-serif)
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Geist Mono for code, prices, and technical data (per 0G brand kit)
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "0G Compute Network Example",
  description: "Web example for 0G Compute Network SDK",
  icons: {
    icon: "/favicon.svg",
  },
};

const LayoutLoader = () => {
  return <LayoutLoaderView />
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootLayoutView spaceGrotesk={spaceGrotesk} geistMono={geistMono} LayoutLoader={LayoutLoader} viewChildren={children} />
}
