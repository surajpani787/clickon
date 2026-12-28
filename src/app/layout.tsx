import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeModeSync } from "@/components/layout/ThemeModeSync";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { SubscriptionGateModal } from "@/components/viewfinder/SubscriptionGateModal";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "CLICKON — Direct Marketplace for Photographers & Cinematographers",
  description:
    "Browse verified wedding photographers, fashion creatives, and cinematographers worldwide. Unlock direct WhatsApp & phone contacts with 0% booking commission.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-mode="events"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink-primary">
        <div className="film-grain-overlay" aria-hidden="true" />
        <ThemeModeSync />
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <MobileBottomBar />
        <SubscriptionGateModal />
      </body>
    </html>
  );
}
