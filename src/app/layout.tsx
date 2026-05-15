import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { AuthModalProvider } from "@/context/AuthModalContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUNA — AI Guidance That Understands You Deeply",
  description: "LUNA is your emotionally intelligent AI partner that combines three specialized agents to help you navigate life with clarity, purpose, and deep self-awareness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[var(--font-inter)]">
        <AuthModalProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </AuthModalProvider>
      </body>
    </html>
  );
}
