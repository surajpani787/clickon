import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SubscriptionGateModal } from "@/components/viewfinder/SubscriptionGateModal";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShutterWork — Find & Hire Verified Photographers Directly (0% Commission)",
  description:
    "Browse verified wedding, event, fashion, and film portfolios—and unlock direct WhatsApp & phone contacts instantly with zero commission.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink-primary">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <SubscriptionGateModal />
      </body>
    </html>
  );
}
