import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fictional Stock Market Simulator",
  description: "Experience the thrill of the market with fictional companies and real-time simulations.",
};

import { PortfolioProvider } from "@/context/PortfolioContext";
import Link from "next/link";
import { LineChart } from "lucide-react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50 min-h-screen`}
      >
        <PortfolioProvider>
          <div className="flex flex-col min-h-screen">
            <header className="border-b border-slate-900 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
              <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group shrink-0">
                  <div className="p-1.5 rounded-lg bg-blue-600 group-hover:bg-blue-500 transition-colors">
                    <LineChart className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <span className="font-black text-base sm:text-lg tracking-tighter italic">
                    SANDBOX<span className="text-blue-500">STOCKS</span>
                  </span>
                </Link>
                <div className="flex items-center gap-3 sm:gap-6">
                  <Link href="/dashboard" className="hidden sm:block text-sm font-bold text-slate-400 hover:text-white transition-colors">
                    Terminal
                  </Link>
                  <Link 
                    href="/dashboard" 
                    className="px-3 sm:px-4 py-2 bg-slate-100 text-slate-950 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest hover:bg-white transition-all active:scale-95 whitespace-nowrap"
                  >
                    Start Trading
                  </Link>
                </div>
              </nav>
            </header>
            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
              {children}
            </main>
          </div>
        </PortfolioProvider>
      </body>
    </html>
  );
}
