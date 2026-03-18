"use client";

import { useEffect, useRef } from "react";
import { createChart, ColorType, LineSeries, CrosshairMode } from "lightweight-charts";

interface StockChartProps {
  history: number[];
  color: string;
}

export const StockChart = ({ history, color }: StockChartProps) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const seriesRef = useRef<any>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Ensure container has some dimensions before starting
    if (chartContainerRef.current.clientWidth === 0) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#94a3b8", // slate-400
        fontSize: 10,
        fontFamily: "Inter, sans-serif",
      },
      grid: {
        vertLines: { color: "#1e293b" }, // slate-800
        horzLines: { color: "#1e293b" }, // slate-800
      },
      rightPriceScale: {
        visible: true,
        borderColor: "#334155", // slate-700
      },
      timeScale: {
        visible: true,
        borderColor: "#334155", // slate-700
        timeVisible: true,
        secondsVisible: true,
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          labelVisible: true,
          color: "#475569",
        },
        horzLine: {
          labelVisible: true,
          color: "#475569",
        },
      },
      handleScroll: true,
      handleScale: true,
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight || 100,
    });

    try {
      // Standard v5 pattern: addSeries(SeriesClass, options)
      const series = chart.addSeries(LineSeries, {
        color: color,
        lineWidth: 2,
        priceLineVisible: false,
        lastValueVisible: false,
        crosshairMarkerVisible: false,
      });
      seriesRef.current = series;
    } catch (err) {
      console.error("Error creating line series:", err);
    }

    const resizeObserver = new ResizeObserver(entries => {
      if (entries.length === 0 || !entries[0].contentRect) return;
      const { width, height } = entries[0].contentRect;
      chart.applyOptions({ width, height });
    });

    resizeObserver.observe(chartContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      seriesRef.current = null;
    };
  }, [color]);

  useEffect(() => {
    if (seriesRef.current && history.length > 0) {
      const now = Math.floor(Date.now() / 1000);
      const data = history.map((price, index) => ({
        // Pseudo-timestamps: each point is 1 second apart in the past
        time: (now - (history.length - index)) as any,
        value: Number(price),
      }));
      
      try {
        seriesRef.current.setData(data);
      } catch (e) {
        console.error("Failed to set chart data:", e);
      }
    }
  }, [history]);

  return (
    <div 
      ref={chartContainerRef} 
      className="w-full h-full mt-1 relative overflow-hidden" 
    />
  );
};
