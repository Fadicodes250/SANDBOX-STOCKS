"use client";

import Link from "next/link";
import { TrendingUp, BarChart3, ShieldCheck, Zap, ArrowRight, Play } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] text-slate-100">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4 space-y-8 relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-indigo-600/10 blur-[100px] rounded-full -z-10" />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-sm mb-4">
          <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Market Engine v2.0 Live</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-tight italic">
          SANDBOX<span className="text-blue-500">STOCKS</span>
        </h1>
        
        <p className="max-w-2xl text-xl text-slate-400 font-medium">
          Master the art of the trade with zero risk. A lightning-fast, real-time market simulator designed for the next generation of investors.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link 
            href="/dashboard"
            className="group px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-2xl shadow-blue-900/40 flex items-center gap-3 active:scale-95"
          >
            Start Trading <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white rounded-2xl font-black uppercase tracking-widest transition-all flex items-center gap-3">
            Watch Demo <Play className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Stat badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 w-full max-w-4xl">
           {[
             { icon: <TrendingUp className="text-emerald-400" />, label: "Volatile Markets", val: "24/7" },
             { icon: <ShieldCheck className="text-blue-400" />, label: "Risk Exposure", val: "0%" },
             { icon: <BarChart3 className="text-indigo-400" />, label: "Live Data Feed", val: "3s" },
             { icon: <Zap className="text-amber-400" />, label: "Trade Execution", val: "Instant" }
           ].map((stat, i) => (
             <div key={stat.label} className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-2xl backdrop-blur-md">
                <div className="mb-2">{stat.icon}</div>
                <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{stat.label}</div>
                <div className="text-xl font-black">{stat.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 border-t border-slate-900/50">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold italic">Real-Time Simulation</h3>
            <p className="text-slate-400 leading-relaxed font-medium">
              Experience authentic market volatility powered by our proprietary Random Walk algorithm. Prices update every 3 seconds, mirroring the intensity of a live trading floor.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold italic">Professional Analytics</h3>
            <p className="text-slate-400 leading-relaxed font-medium">
              Utilize industry-standard Lightweight Charts for technical analysis. Track price history, identify trends, and make data-driven decisions on fictional assets.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold italic">Smart Portfolio</h3>
            <p className="text-slate-400 leading-relaxed font-medium">
              Manage your $10,000 initialization with precision. Our engine calculates average cost basis and real-time Profit/Loss across all your positions automatically.
            </p>
          </div>
      </section>

      {/* Footer Branding */}
      <footer className="mt-auto py-8 text-center border-t border-slate-900/50">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">
          Developed by <span className="text-blue-500">Fadi Vakkayil</span>
        </p>
        <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.4em]">
          &copy; 2026 Sandbox Stocks • Infinite Growth Platform
        </p>
      </footer>
    </div>
  );
}
