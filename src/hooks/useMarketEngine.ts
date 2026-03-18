"use client";

import { useState, useEffect } from 'react';
import { STOCKS, type Stock } from '@/constants/stocks';

export interface MarketStock extends Stock {
  currentPrice: number;
  history: number[];
  change: number;
}

export const useMarketEngine = (intervalMs: number = 3000) => {
  const [stocks, setStocks] = useState<MarketStock[]>(() => 
    STOCKS.map(stock => ({
      ...stock,
      currentPrice: stock.price,
      history: [stock.price],
      change: 0
    }))
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setStocks(currentStocks => 
        currentStocks.map(stock => {
          // Implement "Random Walk" algorithm
          // Price = CurrentPrice + (Random Change * Volatility)
          // We'll treat Random Change as a value between -5% and +5% of the starting price
          const randomChange = (Math.random() - 0.5) * 2 * (stock.price * 0.05);
          const priceShift = randomChange * stock.volatility;
          
          const newPrice = Math.max(0.01, stock.currentPrice + priceShift);
          const newHistory = [...stock.history, newPrice].slice(-20); // Keep last 20 points
          const percentChange = ((newPrice - stock.price) / stock.price) * 100;

          return {
            ...stock,
            currentPrice: newPrice,
            history: newHistory,
            change: percentChange
          };
        })
      );
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs]);

  return { stocks };
};
