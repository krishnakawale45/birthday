"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import config from "@/config";

// Deterministic background shapes to avoid hydration mismatch
const BG_SHAPES = [
  { w: 80, h: 90, left: 10, top: 15, type: 0 },
  { w: 120, h: 100, left: 75, top: 25, type: 1 },
  { w: 70, h: 80, left: 30, top: 65, type: 0 },
  { w: 110, h: 95, left: 60, top: 80, type: 1 },
  { w: 90, h: 85, left: 5, top: 50, type: 0 },
  { w: 100, h: 110, left: 85, top: 60, type: 1 },
  { w: 75, h: 70, left: 45, top: 10, type: 0 },
  { w: 95, h: 105, left: 20, top: 85, type: 1 },
];

export default function HeroSection({ onStart }) {
  const title = `Happy Birthday ${config.name} ❤️`;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-warm-white via-blush to-pink-soft"
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {BG_SHAPES.map((shape, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-15"
            style={{
              width: `${shape.w}px`,
              height: `${shape.h}px`,
              background:
                shape.type === 0
                  ? "linear-gradient(135deg, #FFB3C6, #E8D5F5)"
                  : "linear-gradient(135deg, #E8D5F5, #FFD6E0)",
              left: `${shape.left}%`,
              top: `${shape.top}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 5 + (i % 5),
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-lg mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {/* Decorative flowers */}
        <motion.div
          className="flex justify-center gap-3 mb-6"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          {["🌸", "✨", "🌸"].map((emoji, i) => (
            <motion.span
              key={i}
              className="text-2xl md:text-3xl"
              animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-[family-name:var(--font-heading)] font-bold text-gradient-pink leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {title.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.03, duration: 0.4 }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base md:text-lg text-text-secondary font-[family-name:var(--font-handwritten)] mb-10 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          This little corner of the internet was made only for you.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={onStart}
          className="relative px-8 py-4 rounded-full bg-gradient-to-r from-pink-deep to-pink-dark text-white font-[family-name:var(--font-heading)] font-medium text-lg shadow-lg cursor-pointer overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(224, 90, 130, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          id="open-surprise-btn"
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ["-200%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative z-10">Open Your Surprise 🎁</span>
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E05A82" strokeWidth="2">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </motion.div>
    </section>
  );
}
