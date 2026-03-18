"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Holding {
  shares: number;
  averageCost: number;
}

interface PortfolioContextType {
  balance: number;
  holdings: Record<string, Holding>;
  buyStock: (symbol: string, amount: number, price: number) => boolean;
  sellStock: (symbol: string, amount: number, price: number) => boolean;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [balance, setBalance] = useState(10000);
  const [holdings, setHoldings] = useState<Record<string, Holding>>({});

  const buyStock = (symbol: string, amount: number, price: number): boolean => {
    const cost = amount * price;
    if (balance >= cost) {
      setBalance(prev => prev - cost);
      setHoldings(prev => {
        const current = prev[symbol] || { shares: 0, averageCost: 0 };
        const totalShares = current.shares + amount;
        const totalCost = (current.shares * current.averageCost) + cost;
        return {
          ...prev,
          [symbol]: {
            shares: totalShares,
            averageCost: totalCost / totalShares,
          },
        };
      });
      return true;
    }
    return false;
  };

  const sellStock = (symbol: string, amount: number, price: number): boolean => {
    const current = holdings[symbol] || { shares: 0, averageCost: 0 };
    if (current.shares >= amount) {
      setBalance(prev => prev + amount * price);
      setHoldings(prev => ({
        ...prev,
        [symbol]: {
          ...current,
          shares: current.shares - amount,
        },
      }));
      return true;
    }
    return false;
  };

  return (
    <PortfolioContext.Provider value={{ balance, holdings, buyStock, sellStock }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
