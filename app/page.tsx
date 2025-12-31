"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import FloatingHearts from "@/components/FloatingHearts";
import Countdown from "@/components/Countdown";
import RomanticLines from "@/components/RomanticLines";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isNewYear, setIsNewYear] = useState(false);
  const [targetDate, setTargetDate] = useState<Date | null>(null);

  useEffect(() => {
    // Set target date to Jan 1, 2026 00:00:00 local time
    // You can adjust this for testing triggers
    const target = new Date("2026-01-01T00:00:00");
    setTargetDate(target);

    // Initial check
    if (new Date() >= target) {
      setIsNewYear(true);
    }
  }, []);

  const handleCountdownComplete = () => {
    setIsNewYear(true);
  };

  if (!targetDate) return null; // Prevent hydration mismatch

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-purple-900 to-slate-900">
      {/* Background Animation */}
      <FloatingHearts />

      {/* Content */}
      <div className="z-10 w-full max-w-4xl px-4 text-center">
        <AnimatePresence mode="wait">
          {!isNewYear ? (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
            >
              {/* 
                 For testing purposes, you can comment out the real Countdown 
                 and simulate completion by calling handleCountdownComplete() 
               */}
              <Countdown targetDate={targetDate} onComplete={handleCountdownComplete} />

              <div className="mt-12 text-slate-300 font-light tracking-wide text-sm opacity-60">
                Waiting for the perfect moment...
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                type: "spring",
                stiffness: 100,
                delay: 0.5
              }}
              className="flex flex-col items-center gap-8"
            >
              <motion.h1
                className="text-5xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-400 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]"
                animate={{
                  textShadow: [
                    "0 0 10px rgba(236,72,153,0.5)",
                    "0 0 20px rgba(236,72,153,0.8)",
                    "0 0 10px rgba(236,72,153,0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Happy New Year
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
              >
                <RomanticLines />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
                className="text-pink-200/50 text-sm mt-8"
              >
                2026 • Forever & Always
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Overlay to darken background slightly for better text contrast */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none z-0" />
    </main>
  );
}
