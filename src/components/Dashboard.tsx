"use client";

import React, { useState, useMemo } from "react";
import { useMarketEngine } from "@/hooks/useMarketEngine";
import { usePortfolio } from "@/context/PortfolioContext";
import { StockChart } from "@/components/StockChart";
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Briefcase, 
  ArrowUpRight, 
  ArrowDownRight,
  LineChart,
  Activity,
  History
} from "lucide-react";

export const Dashboard = () => {
  const { stocks } = useMarketEngine(3000);
  const { balance, holdings, buyStock, sellStock } = usePortfolio();
  const [selectedStockId, setSelectedStockId] = useState<string>(stocks[0]?.id || "");

  const selectedStock = useMemo(
    () => stocks.find((s) => s.id === selectedStockId) || stocks[0],
    [stocks, selectedStockId]
  );

  const totalPL = useMemo(() => {
    return Object.entries(holdings).reduce((acc, [symbol, holding]) => {
      const stock = stocks.find(s => s.symbol === symbol);
      if (stock && holding.shares > 0) {
        return acc + (stock.currentPrice - holding.averageCost) * holding.shares;
      }
      return acc;
    }, 0);
  }, [holdings, stocks]);

  const portfolioValue = useMemo(() => {
    const assetsValue = Object.entries(holdings).reduce((acc, [symbol, holding]) => {
      const stock = stocks.find(s => s.symbol === symbol);
      if (stock) return acc + stock.currentPrice * holding.shares;
      return acc;
    }, 0);
    return assetsValue + balance;
  }, [holdings, stocks, balance]);

  if (!selectedStock) return <div className="p-8 text-center text-slate-500">Loading Market Data...</div>;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] gap-4 text-slate-100">
      <div className="flex flex-1 gap-4 overflow-hidden">
        {/* Sidebar: Stock List */}
        <aside className="w-80 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col overflow-hidden backdrop-blur-md">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-400" />
              <h2 className="font-bold text-sm uppercase tracking-widest text-slate-400">Market Watch</h2>
            </div>
            <div className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">
              By Fadi Vakkayil
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {stocks.map((stock) => (
              <button
                key={stock.id}
                onClick={() => setSelectedStockId(stock.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group ${
                  selectedStockId === stock.id
                    ? "bg-blue-600/20 border border-blue-500/50 shadow-[0_0_15px_-5px_rgba(59,130,246,0.4)]"
                    : "hover:bg-slate-800/50 border border-transparent"
                }`}
              >
                <div className="text-left">
                  <div className="text-sm font-bold tracking-tight">{stock.symbol}</div>
                  <div className="text-[10px] text-slate-500 font-medium truncate w-32">{stock.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono font-bold">${stock.currentPrice.toFixed(2)}</div>
                  <div className={`text-[10px] font-bold flex items-center justify-end gap-1 ${
                    stock.change >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}>
                    {stock.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                    {Math.abs(stock.change).toFixed(2)}%
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content: Selected Stock Chart & Trading */}
        <main className="flex-1 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col overflow-hidden backdrop-blur-md relative">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/30">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-widest">
                  {selectedStock.symbol}
                </span>
                <h1 className="text-2xl font-bold">{selectedStock.name}</h1>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-mono font-bold tabular-nums">
                  ${selectedStock.currentPrice.toFixed(2)}
                </span>
                <span className={`flex items-center gap-1 font-bold ${
                  selectedStock.change >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}>
                  {selectedStock.change >= 0 ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                  {Math.abs(selectedStock.change).toFixed(2)}%
                </span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="text-right mr-4 border-r border-slate-800 pr-4">
                <div className="text-[10px] uppercase text-slate-500 font-bold mb-1 tracking-widest">Your Position</div>
                <div className="text-lg font-mono font-bold">
                  {holdings[selectedStock.symbol]?.shares || 0} <span className="text-xs text-slate-500 font-normal">Shares</span>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <button 
                  onClick={() => buyStock(selectedStock.symbol, 1, selectedStock.currentPrice)}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white rounded-xl text-sm font-black uppercase tracking-widest transition-all shadow-lg shadow-emerald-900/20"
                >
                  Buy
                </button>
                <button 
                  onClick={() => sellStock(selectedStock.symbol, 1, selectedStock.currentPrice)}
                  disabled={!(holdings[selectedStock.symbol]?.shares > 0)}
                  className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 active:scale-95 disabled:opacity-30 text-white rounded-xl text-sm font-black uppercase tracking-widest transition-all shadow-lg shadow-rose-900/20"
                >
                  Sell
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 p-4 relative min-h-[400px]">
            <div className="absolute top-4 left-6 z-10 flex items-center gap-2 text-slate-500 text-xs">
              <LineChart className="w-3 h-3" />
              <span>Real-time Technical Analysis</span>
            </div>
            <StockChart 
              history={selectedStock.history} 
              color={selectedStock.change >= 0 ? "#10b981" : "#f43f5e"} 
            />
          </div>
        </main>
      </div>

      {/* Bottom Panel: Portfolio Summary */}
      <footer className="h-32 bg-slate-900/70 border border-slate-800 rounded-2xl flex items-center p-6 gap-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
        
        <div className="flex items-center gap-4 border-r border-slate-800 pr-8">
          <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20">
            <Wallet className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <div className="text-[10px] uppercase text-slate-500 font-black tracking-widest mb-1">Available Cash</div>
            <div className="text-2xl font-mono font-bold text-white tabular-nums">
              ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 border-r border-slate-800 pr-8">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
            <Briefcase className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <div className="text-[10px] uppercase text-slate-500 font-black tracking-widest mb-1">Total Assets</div>
            <div className="text-2xl font-mono font-bold text-white tabular-nums">
              ${portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl border ${
            totalPL >= 0 
            ? "bg-emerald-500/10 border-emerald-500/20" 
            : "bg-rose-500/10 border-rose-500/20"
          }`}>
            <History className={`w-6 h-6 ${totalPL >= 0 ? "text-emerald-400" : "text-rose-400"}`} />
          </div>
          <div>
            <div className="text-[10px] uppercase text-slate-500 font-black tracking-widest mb-1">Total P/L</div>
            <div className={`text-2xl font-mono font-bold tabular-nums ${
              totalPL >= 0 ? "text-emerald-400" : "text-rose-400"
            }`}>
              {totalPL >= 0 ? "+" : ""}${totalPL.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700">
           <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
           <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Market Open • Live Feed</span>
        </div>
      </footer>
    </div>
  );
};
