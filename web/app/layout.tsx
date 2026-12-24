import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ChatSlot } from "@/components/ChatSlot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FinEdge Capital | Personal and two-wheeler loans",
    template: "%s | FinEdge Capital",
  },
  description:
    "Check your dues, pay your EMI or apply for a personal or two-wheeler loan with FinEdge Capital, a fictional lender built for training.",
  applicationName: "FinEdge Capital",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0F4C5C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-accent px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatSlot />
      </body>
    </html>
  );
}
