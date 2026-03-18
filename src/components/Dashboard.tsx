"use client";

import React, { useState, useMemo } from "react";
import { useMarketEngine } from "@/hooks/useMarketEngine";
import { usePortfolio } from "@/context/PortfolioContext";
import { StockChart } from "@/components/StockChart";
import { NewsTicker } from "./NewsTicker";
import { motion, Variants } from "framer-motion";
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Briefcase, 
  ArrowUpRight, 
  ArrowDownRight,
  LineChart,
  Activity,
  History,
  Zap
} from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
};

export const Dashboard = () => {
  const [simulationSpeed, setSimulationSpeed] = useState(3000);
  const { stocks, activeNews } = useMarketEngine(simulationSpeed);
  const { balance, holdings, buyStock, sellStock } = usePortfolio();
  const [selectedStockId, setSelectedStockId] = useState<string>(stocks[0]?.id || "");

  const timeframes = [
    { label: "1m (Standard)", value: 3000 },
    { label: "5m (Fast)", value: 1000 },
    { label: "1h (Warp)", value: 300 },
  ];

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
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6 text-slate-100 pb-10"
    >
      <motion.div variants={itemVariants}>
        <NewsTicker activeNews={activeNews} />
      </motion.div>
      
      <div className="flex flex-col lg:grid lg:grid-cols-[280px_1fr_320px] gap-6">
        
        {/* Column 1: Stock List */}
        <motion.aside variants={itemVariants} className="lg:h-[calc(100vh-8rem)] flex flex-col gap-4 overflow-hidden shrink-0">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col h-full overflow-hidden backdrop-blur-md">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-400" />
                <h2 className="font-bold text-xs uppercase tracking-widest text-slate-400">Watchlist</h2>
              </div>
              <div className="hidden lg:block text-[9px] font-black text-slate-600 uppercase">
                Live
              </div>
            </div>
            
            <div className="flex lg:flex-col overflow-x-auto lg:overflow-y-auto p-2 gap-2 scrollbar-hide flex-1">
              {stocks.map((stock) => (
                <button
                  key={stock.id}
                  onClick={() => setSelectedStockId(stock.id)}
                  className={`flex-shrink-0 lg:flex-none flex items-center justify-between p-3 rounded-xl transition-all duration-200 border ${
                    selectedStockId === stock.id
                      ? "bg-blue-600/20 border-blue-500/50 shadow-lg shadow-blue-900/10"
                      : "bg-slate-900/40 border-slate-800 lg:border-transparent hover:bg-slate-800/60"
                  }`}
                >
                  <div className="text-left flex-1 min-w-0">
                    <div className="text-xs font-black tracking-tight">{stock.symbol}</div>
                    <div className="hidden lg:block text-[9px] text-slate-500 font-bold truncate pr-2">{stock.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold">${stock.currentPrice.toFixed(2)}</div>
                    <div className={`text-[9px] font-bold flex items-center justify-end gap-1 ${
                      stock.change >= 0 ? "text-emerald-400" : "text-rose-400"
                    }`}>
                      {stock.change.toFixed(2)}%
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* Column 2: Main Chart */}
        <motion.main variants={itemVariants} className="flex flex-col gap-6 overflow-hidden">
          <section className="bg-slate-900/40 border border-slate-800 rounded-3xl flex flex-col overflow-hidden backdrop-blur-md">
            <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/20">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest">
                    {selectedStock.symbol}
                  </span>
                  <h1 className="text-2xl font-bold italic tracking-tight">{selectedStock.name}</h1>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-mono font-black tabular-nums">
                    ${selectedStock.currentPrice.toFixed(2)}
                  </span>
                  <span className={`px-2 py-1 rounded-lg text-xs font-black flex items-center gap-1 ${
                    selectedStock.change >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                  }`}>
                    {selectedStock.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(selectedStock.change).toFixed(2)}%
                  </span>
                </div>
              </div>

              <div className="flex bg-slate-800/40 p-1 rounded-xl border border-slate-700 w-full sm:w-auto overflow-x-auto">
                {timeframes.map((tf) => (
                  <button
                    key={tf.label}
                    onClick={() => setSimulationSpeed(tf.value)}
                    className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                      simulationSpeed === tf.value
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {tf.label.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 relative h-[300px] lg:h-[600px] w-full">
              <StockChart 
                history={selectedStock.history} 
                color={selectedStock.change >= 0 ? "#10b981" : "#f43f5e"} 
              />
            </div>
          </section>
        </motion.main>

        {/* Column 3: Trading & Portfolio Panel */}
        <motion.aside variants={itemVariants} className="flex flex-col gap-6">
          {/* Action Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap className="w-12 h-12 text-blue-400" />
            </div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2">
              <Zap className="w-3 h-3 text-blue-400" /> Executive Trade
            </h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center bg-slate-800/30 p-4 rounded-2xl border border-slate-800/50">
                <span className="text-[10px] font-black uppercase text-slate-500">Position</span>
                <span className="text-lg font-mono font-black">{holdings[selectedStock.symbol]?.shares || 0}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-800/30 p-4 rounded-2xl border border-slate-800/50 text-emerald-400">
                <span className="text-[10px] font-black uppercase text-slate-500">Avg Cost</span>
                <span className="text-lg font-mono font-black">${(holdings[selectedStock.symbol]?.averageCost || 0).toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => buyStock(selectedStock.symbol, 1, selectedStock.currentPrice)}
                className="py-4 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-emerald-900/30"
              >
                Buy
              </button>
              <button 
                onClick={() => sellStock(selectedStock.symbol, 1, selectedStock.currentPrice)}
                disabled={!(holdings[selectedStock.symbol]?.shares > 0)}
                className="py-4 bg-rose-600 hover:bg-rose-500 active:scale-95 disabled:opacity-20 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-rose-900/30"
              >
                Sell
              </button>
            </div>
          </div>

          {/* Wallet Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md flex-1">
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Wallet className="w-3 h-3 text-indigo-400" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Liquidity</span>
                </div>
                <div className="text-2xl font-mono font-black text-white">${balance.toLocaleString()}</div>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="w-3 h-3 text-blue-400" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Net Worth</span>
                </div>
                <div className="text-2xl font-mono font-black text-white">${portfolioValue.toLocaleString()}</div>
              </div>

              <div className={`p-4 rounded-2xl border ${totalPL >= 0 ? "bg-emerald-500/5 border-emerald-500/20" : "bg-rose-500/5 border-rose-500/20"}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total P/L</span>
                  <History className={`w-3 h-3 ${totalPL >= 0 ? "text-emerald-400" : "text-rose-400"}`} />
                </div>
                <div className={`text-xl font-mono font-black ${totalPL >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  {totalPL >= 0 ? "+" : ""}${totalPL.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </motion.div>
  );
};
