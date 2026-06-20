"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "@/config";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [hearts, setHearts] = useState([]);

  // Generate random positions only on the client to avoid hydration mismatch
  useEffect(() => {
    setHearts(
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${(i * 8.3 + 5) % 100}%`,
        top: `${(i * 7.7 + 10) % 100}%`,
        fontSize: `${14 + (i % 5) * 3}px`,
        delay: (i * 0.15) % 2,
        duration: 3 + (i % 4),
      }))
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(() => onComplete?.(), 500);
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-warm-white via-blush to-pink-soft"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Floating background hearts */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {hearts.map((h) => (
              <motion.div
                key={h.id}
                className="absolute text-pink-medium opacity-20"
                style={{
                  left: h.left,
                  top: h.top,
                  fontSize: h.fontSize,
                }}
                animate={{
                  y: [0, -30, 0],
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: h.duration,
                  repeat: Infinity,
                  delay: h.delay,
                  ease: "easeInOut",
                }}
              >
                ❤️
              </motion.div>
            ))}
          </div>

          {/* Blooming flower */}
          <motion.div
            className="mb-8"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 100 100"
              className="drop-shadow-lg"
            >
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <motion.ellipse
                  key={i}
                  cx="50"
                  cy="30"
                  rx="15"
                  ry="22"
                  fill={i % 2 === 0 ? "#FFB3C6" : "#E8D5F5"}
                  opacity="0.85"
                  transform={`rotate(${angle} 50 50)`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: "backOut" }}
                />
              ))}
              <motion.circle
                cx="50"
                cy="50"
                r="12"
                fill="#FFD6E0"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5, ease: "backOut" }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="6"
                fill="#FF8FAB"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4, duration: 0.4, ease: "backOut" }}
              />
            </svg>
          </motion.div>

          {/* Loading text */}
          <motion.p
            className="text-lg md:text-xl font-[family-name:var(--font-handwritten)] text-pink-dark text-center px-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Preparing a little surprise for You ❤️
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 md:w-64 h-1.5 bg-white/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-pink-medium via-pink-deep to-lavender-dark"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          {/* Sparkle dots */}
          <div className="mt-6 flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-pink-deep"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
