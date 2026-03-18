"use client";

import Link from "next/link";
import { TrendingUp, BarChart3, ShieldCheck, Zap, ArrowRight, Play, Cpu, Globe, Fingerprint } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { SplashScreen } from "@/components/SplashScreen";

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 2.8, // Wait for splash to start fading
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  },
};

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen text-slate-100 bg-slate-950">
      <SplashScreen />

      {/* Hero Section */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center justify-center text-center py-32 px-4 space-y-12 relative overflow-hidden"
      >
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-indigo-600/10 blur-[100px] rounded-full -z-10" />

        <motion.div 
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-sm shadow-[0_0_20px_rgba(37,99,235,0.1)]"
        >
          <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">Global Terminal v2.4 Online</span>
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-tight italic"
        >
          SANDBOX<span className="text-blue-500">STOCKS</span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="max-w-3xl text-xl md:text-2xl text-slate-400 font-medium leading-relaxed"
        >
          The ultimate high-fidelity market simulator. Master complex instrument trading with <span className="text-white">zero risk</span> and <span className="text-white">real-time</span> execution protocols.
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 pt-4 w-full sm:w-auto"
        >
          <Link 
            href="/dashboard"
            className="group px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-3xl font-black uppercase tracking-widest transition-all shadow-2xl shadow-blue-900/40 flex items-center justify-center gap-3 active:scale-95 text-sm"
          >
            Access Terminal <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-10 py-5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white rounded-3xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 text-sm">
            Operational Overview <Play className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Floating Stat badges */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 w-full max-w-5xl"
        >
           {[
             { icon: <TrendingUp className="text-emerald-400" />, label: "Volatile Markets", val: "24/7" },
             { icon: <ShieldCheck className="text-blue-400" />, label: "Risk Exposure", val: "0%" },
             { icon: <BarChart3 className="text-indigo-400" />, label: "Live Data Feed", val: "3s" },
             { icon: <Zap className="text-amber-400" />, label: "Trade Execution", val: "Instant" }
           ].map((stat, i) => (
             <div key={stat.label} className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-3xl backdrop-blur-md group hover:border-blue-500/30 transition-colors">
                <div className="mb-3 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em] mb-1">{stat.label}</div>
                <div className="text-2xl font-black italic tracking-tighter">{stat.val}</div>
             </div>
           ))}
        </motion.div>
      </motion.section>

      {/* About Section */}
      <section className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-6">
              <Globe className="w-3 h-3" /> Mission Protocol
            </div>
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tight mb-8 leading-tight">
              Bridging the gap between <span className="text-blue-500">Learning</span> and <span className="text-blue-500">Execution</span>.
            </h2>
            <div className="space-y-6 text-slate-400 text-lg font-medium leading-relaxed">
              <p>
                Sandbox Stocks is built for those who find standard educational tools boring. We believe the best way to learn the market is to be <span className="text-white italic">in it</span>, without the fear of bankruptcy.
              </p>
              <p>
                Designed by <span className="text-blue-400 font-bold">Fadi Vakkayil</span>, this platform combines real-world trading mechanics with a cinematic, gaming-inspired interface. Every price point is calculated in real-time, and every news event is designed to test your reflexes.
              </p>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="grid grid-cols-2 gap-4 relative"
          >
            <div className="absolute -inset-4 bg-blue-600/5 blur-3xl rounded-full -z-10" />
            <div className="space-y-4">
              <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center text-center group hover:bg-slate-800/80 transition-colors">
                <Cpu className="w-8 h-8 text-blue-500 mb-4" />
                <h4 className="text-sm font-black uppercase tracking-widest mb-2">Market Engine</h4>
                <p className="text-[11px] text-slate-500 font-bold">Proprietary Random Walk & Volatility logic.</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center text-center group hover:bg-slate-800/80 transition-colors translate-x-4">
                <Fingerprint className="w-8 h-8 text-indigo-500 mb-4" />
                <h4 className="text-sm font-black uppercase tracking-widest mb-2">Secure State</h4>
                <p className="text-[11px] text-slate-500 font-bold">Local-First architecture for instant response.</p>
              </div>
            </div>
            <div className="pt-12 space-y-4">
              <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center text-center group hover:bg-slate-800/80 transition-colors">
                <BarChart3 className="w-8 h-8 text-emerald-500 mb-4" />
                <h4 className="text-sm font-black uppercase tracking-widest mb-2">Pro Charts</h4>
                <p className="text-[11px] text-slate-500 font-bold">High-performance canvas rendering protocols.</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center text-center group hover:bg-slate-800/80 transition-colors -translate-x-4">
                <Zap className="w-8 h-8 text-amber-500 mb-4" />
                <h4 className="text-sm font-black uppercase tracking-widest mb-2">Turbo Ticks</h4>
                <p className="text-[11px] text-slate-500 font-bold">Choose your timeframe, speed up history.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid Expansion */}
      <section className="py-32 grid grid-cols-1 md:grid-cols-3 gap-12 px-8 border-t border-slate-900/50 bg-slate-900/10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-4">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter">Real-Time Core</h3>
            <p className="text-slate-400 leading-relaxed font-medium">
              Experience authentic market volatility powered by our proprietary Random Walk algorithm. Prices update every 3 seconds, mirroring the intensity of a live trading floor.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="space-y-4">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter">Financial Grade</h3>
            <p className="text-slate-400 leading-relaxed font-medium">
              Utilize industry-standard Lightweight Charts for technical analysis. Track price history, identify trends, and make data-driven decisions on fictional assets.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="space-y-4">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter">Liquidity Engine</h3>
            <p className="text-slate-400 leading-relaxed font-medium">
              Manage your initial $10,000 liquidity with precision. Our engine calculates average cost basis and real-time Profit/Loss across all your positions automatically.
            </p>
          </motion.div>
      </section>

      {/* Footer Branding */}
      <footer className="mt-auto py-12 text-center border-t border-slate-900/50 bg-slate-950">
        <p className="text-xs font-black text-slate-500 uppercase tracking-[0.4em] mb-2 leading-relaxed">
          Masterminded by <span className="text-blue-500">Fadi Vakkayil</span>
        </p>
        <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.6em]">
          &copy; 2026 Sandbox Stocks • Cinematic Trading Protocols
        </p>
      </footer>
    </div>
  );
}
