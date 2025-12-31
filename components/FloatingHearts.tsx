"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface FloatingHeart {
  id: number;
  x: number;
  scale: number;
  duration: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // interval to add new hearts
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        x: Math.random() * 100, // random position 0-100%
        scale: 0.5 + Math.random() * 1, // random scale 0.5-1.5
        duration: 10 + Math.random() * 10, // slower duration 10-20s for a calm effect
      };

      setHearts((prev) => [...prev, newHeart]);

      // cleanup old hearts to prevent memory issues
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, newHeart.duration * 1000);
    }, 2000); // add a heart every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 1, 1, 0], // fade in, stay, fade out
            }}
            transition={{
              duration: heart.duration,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: `${heart.x}%`,
            }}
          >
            <Heart
              className="text-pink-500/30"
              fill="currentColor"
              style={{
                width: `${heart.scale * 24}px`,
                height: `${heart.scale * 24}px`,
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
