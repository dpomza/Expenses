import type { Metadata } from "next";
import { Orbitron, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ControlGastos",
  description: "Track and manage your personal expenses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
  <html lang="en">
      <body className={`${orbitron.variable} ${shareTechMono.variable} min-h-screen`}>
        {/* Grid overlay */}
        <div className="tron-grid-bg fixed inset-0 pointer-events-none z-0" />
        {/* Radial vignette */}
        <div className="tron-vignette fixed inset-0 pointer-events-none z-0" />
        <div className="relative z-10">
          <Navigation />
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
