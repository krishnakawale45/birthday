"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import config from "@/config";

function CounterDigit({ value, label }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="relative w-16 h-20 md:w-20 md:h-24 rounded-2xl overflow-hidden">
        {/* Glassmorphic background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,214,224,0.4), rgba(232,213,245,0.3))",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255,214,224,0.35)",
          }}
        />
        <motion.div
          className="relative z-10 flex items-center justify-center h-full"
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <span className="text-3xl md:text-4xl font-[family-name:var(--font-heading)] font-bold text-gradient-pink">
            {value}
          </span>
        </motion.div>
      </div>
      <span className="text-[10px] md:text-xs text-text-light font-[family-name:var(--font-handwritten)] mt-2 tracking-wider uppercase">
        {label}
      </span>
    </motion.div>
  );
}

export default function LoveCounter() {
  const [timeElapsed, setTimeElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const startDate = new Date(config.relationshipStartDate);

    const update = () => {
      const now = new Date();
      const diff = now - startDate;

      if (diff < 0) {
        setTimeElapsed({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const seconds = Math.floor(diff / 1000) % 60;
      const minutes = Math.floor(diff / (1000 * 60)) % 60;
      const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      setTimeElapsed({ days, hours, minutes, seconds });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="love-counter"
      className="section-padding min-h-[70vh] flex flex-col items-center justify-center bg-gradient-to-b from-warm-white via-blush to-lavender/20"
    >
      {/* Decorative hearts */}
      <motion.div
        className="flex gap-2 mb-4"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring" }}
      >
        {["💕", "✨", "💕"].map((e, i) => (
          <motion.span
            key={i}
            className="text-xl md:text-2xl"
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            {e}
          </motion.span>
        ))}
      </motion.div>

      <motion.h2
        className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Officially Obsessed 
      </motion.h2>
      <motion.h2
        className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
      >
        With You Since…
      </motion.h2>

      {/* Counter digits */}
      <motion.div
        className="flex items-center gap-3 md:gap-5"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, type: "spring" }}
      >
        <CounterDigit value={timeElapsed.days} label="Days" />
        <span className="text-2xl md:text-3xl text-pink-deep font-bold mt-[-1.5rem]">
          :
        </span>
        <CounterDigit value={timeElapsed.hours} label="Hours" />
        <span className="text-2xl md:text-3xl text-pink-deep font-bold mt-[-1.5rem]">
          :
        </span>
        <CounterDigit value={timeElapsed.minutes} label="Minutes" />
        <span className="text-2xl md:text-3xl text-pink-deep font-bold mt-[-1.5rem]">
          :
        </span>
        <CounterDigit value={timeElapsed.seconds} label="Seconds" />
      </motion.div>

      <motion.p
        className="text-sm md:text-base text-text-secondary font-[family-name:var(--font-handwritten)] mt-8 text-center max-w-xs leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        …and still falling for you more every day. 💗
      </motion.p>
    </section>
  );
}
