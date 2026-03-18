"use client";

import { useState, useEffect, useRef } from 'react';
import { STOCKS, type Stock } from '@/constants/stocks';
import { NEWS_EVENTS, type NewsEvent } from '@/constants/news';

export interface MarketStock extends Stock {
  currentPrice: number;
  history: number[];
  change: number;
}

export interface ActiveNews {
  event: NewsEvent;
  ticksRemaining: number;
}

const HISTORY_LIMIT = 100;
const NEWS_INTERVAL_MS = 60000;

export const useMarketEngine = (intervalMs: number = 3000) => {
  const [stocks, setStocks] = useState<MarketStock[]>(() => 
    STOCKS.map(stock => ({
      ...stock,
      currentPrice: stock.price,
      history: Array(HISTORY_LIMIT).fill(stock.price),
      change: 0
    }))
  );

  const [activeNews, setActiveNews] = useState<ActiveNews | null>(null);
  const timeSinceLastNews = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      timeSinceLastNews.current += intervalMs;
      
      let nextNews = activeNews;
      if (timeSinceLastNews.current >= NEWS_INTERVAL_MS) {
        const randomEvent = NEWS_EVENTS[Math.floor(Math.random() * NEWS_EVENTS.length)];
        nextNews = { event: randomEvent, ticksRemaining: 3 };
        timeSinceLastNews.current = 0;
        setActiveNews(nextNews);
      } else if (nextNews && nextNews.ticksRemaining > 0) {
        nextNews = { ...nextNews, ticksRemaining: nextNews.ticksRemaining - 1 };
        if (nextNews.ticksRemaining === 0) {
          nextNews = null;
        }
        setActiveNews(nextNews);
      }

      setStocks(currentStocks => 
        currentStocks.map(stock => {
          let multiplier = 1;
          if (nextNews && nextNews.event.targetTicker === stock.symbol) {
            multiplier = nextNews.event.impact;
          }

          const randomChange = (Math.random() - 0.5) * 2 * (stock.price * 0.05);
          const priceShift = randomChange * stock.volatility * multiplier;
          
          const newPrice = Math.max(0.01, stock.currentPrice + priceShift);
          const newHistory = [...stock.history.slice(1), newPrice];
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
  }, [intervalMs, activeNews]);

  return { stocks, activeNews };
};
