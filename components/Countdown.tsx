"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function Countdown({
    targetDate,
    onComplete,
}: {
    targetDate: Date;
    onComplete: () => void;
}) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            if (difference <= 0) {
                onComplete();
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
            }

            return {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        };

        // Initial calculation
        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            const tl = calculateTimeLeft();
            setTimeLeft(tl);
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate, onComplete]);

    return (
        <div className="flex flex-col items-center justify-center p-8 z-10 relative">
            <h2 className="text-2xl md:text-4xl font-light text-pink-300 mb-8 tracking-widest uppercase">
                Countdown to Magic
            </h2>
            <div className="grid grid-cols-4 gap-4 md:gap-8 text-white">
                {Object.entries(timeLeft).map(([unit, value]) => (
                    <motion.div
                        key={unit}
                        className="flex flex-col items-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 md:p-8 min-w-[80px] md:min-w-[120px] text-center border border-white/20 shadow-xl">
                            <span className="text-3xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                                {String(value).padStart(2, "0")}
                            </span>
                        </div>
                        <span className="mt-4 text-xs md:text-sm uppercase tracking-widest text-pink-200/80">
                            {unit}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
