"use client";

import React from 'react';
import { Megaphone, Zap, TrendingUp, TrendingDown } from 'lucide-react';
import { type ActiveNews } from '@/hooks/useMarketEngine';

interface NewsTickerProps {
  activeNews: ActiveNews | null;
}

export const NewsTicker = ({ activeNews }: NewsTickerProps) => {
  return (
    <div className="w-full bg-slate-950 border-y border-slate-800 h-10 flex items-center overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 px-4 bg-slate-950 z-10 flex items-center gap-2 border-r border-slate-800 shadow-[10px_0_15px_-5px_rgba(2,6,23,0.8)]">
        <Megaphone className="w-3.5 h-3.5 text-blue-400" />
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 whitespace-nowrap">
          Live Catalyst
        </span>
      </div>

      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div className={`whitespace-nowrap flex items-center gap-8 pl-8 ${activeNews ? 'animate-marquee' : ''}`}>
          {activeNews ? (
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <Zap className="w-3 h-3 text-yellow-400" />
                <span className="text-sm font-bold tracking-tight text-white uppercase italic">
                  Critical Impact:
                </span>
              </span>
              <span className="text-sm font-medium text-slate-300">
                {activeNews.event.headline}
              </span>
              <div className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest flex items-center gap-1 ${
                activeNews.event.impact >= 1 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
              }`}>
                {activeNews.event.targetTicker} {activeNews.event.impact >= 1 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              </div>
              <span className="text-[10px] font-bold text-slate-600 italic">
                (Simulating {activeNews.ticksRemaining} more ticks...)
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-4 opacity-50">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-tight">
                Market Stable • No major catalysts detected in recent network traces • Listening for next global event...
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
