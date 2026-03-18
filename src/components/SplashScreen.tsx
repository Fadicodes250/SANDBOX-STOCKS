"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';

export const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Grid Decoration */}
          <div className="absolute inset-0 opacity-10" 
               style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          <div className="relative flex flex-col items-center">
            {/* Pulsing Ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-8 rounded-full border-2 border-blue-500/30"
            />
            
            {/* Logo Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
              className="bg-blue-600 p-6 rounded-[2rem] shadow-[0_0_50px_-12px_rgba(37,99,235,0.8)] relative z-10"
            >
              <Zap className="w-16 h-16 text-white fill-white" />
            </motion.div>

            {/* Text Animations */}
            <div className="mt-8 text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-4xl font-black italic tracking-tighter text-white uppercase"
              >
                Sandbox <span className="text-blue-500">Stocks</span>
              </motion.h1>
              
              <div className="flex items-center gap-2 mt-4 overflow-hidden h-6">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ delay: 0.8, duration: 1.5, ease: "easeOut" }}
                  className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 whitespace-nowrap"
                >
                  Initializing Neural Terminal...
                </motion.div>
              </div>
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="absolute bottom-12 w-48 h-1 bg-slate-900 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
              className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
