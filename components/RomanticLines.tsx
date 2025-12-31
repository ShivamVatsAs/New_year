"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RomanticLines() {
    const [line, setLine] = useState<string>("Thinking of you...");
    const [loading, setLoading] = useState(false);

    const fetchLine = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/generate-lines", {
                method: "POST",
            });
            const data = await res.json();
            if (data.line) {
                setLine(data.line);
            }
        } catch (error) {
            console.error("Failed to fetch line:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Initial fetch
        fetchLine();

        // Fetch every 10 seconds
        const interval = setInterval(fetchLine, 10000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-32 flex items-center justify-center p-4 max-w-2xl mx-auto z-10 relative">
            <AnimatePresence mode="wait">
                <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 1 }}
                    className="text-xl md:text-3xl font-serif text-center text-pink-100 italic drop-shadow-lg leading-relaxed"
                >
                    &quot;{line}&quot;
                </motion.p>
            </AnimatePresence>
        </div>
    );
}
