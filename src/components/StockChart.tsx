"use client";

import { useEffect, useRef } from "react";
import { createChart, ColorType, LineSeries } from "lightweight-charts";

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
        textColor: "transparent",
      },
      grid: {
        vertLines: { visible: false },
        horzLines: { visible: false },
      },
      rightPriceScale: {
        visible: false,
      },
      timeScale: {
        visible: false,
      },
      handleScroll: false,
      handleScale: false,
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
      const data = history.map((price, index) => ({
        time: index as any,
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
      className="w-full h-24 mt-1 relative overflow-hidden" 
    />
  );
};
