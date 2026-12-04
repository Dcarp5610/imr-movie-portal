/*
 * File: layout.tsx
 * Author: Niko Dewit
 * Date: 2026-12-04
 * Description: This component defines the root layout shared by all pages in
 * the IMR Movie Portal. It receives page content through the children property
 * and imports the global stylesheet, application fonts, navbar, and footer.
 * It renders the navbar at the top, places the requested page content inside
 * the main section, and displays the footer at the bottom. Its output is a
 * consistent application layout with shared navigation and footer elements.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IMR Movie Portal",
  description: "Browse and manage the IMR movie catalogue.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col`}
      >
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
