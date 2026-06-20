"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "@/config";

const CARD_COLORS = {
  pink: { bg: "rgba(255,214,224,0.5)", border: "rgba(255,179,198,0.4)" },
  lavender: { bg: "rgba(232,213,245,0.5)", border: "rgba(201,168,232,0.4)" },
  mint: { bg: "rgba(212,240,231,0.5)", border: "rgba(168,216,200,0.4)" },
  peach: { bg: "rgba(255,218,185,0.5)", border: "rgba(255,180,162,0.4)" },
  blue: { bg: "rgba(214,232,245,0.5)", border: "rgba(168,200,232,0.4)" },
  coral: { bg: "rgba(255,180,162,0.5)", border: "rgba(255,143,171,0.4)" },
};

function ReasonCard({ reason, index, onClick }) {
  const colorSet = CARD_COLORS[reason.color] || CARD_COLORS.pink;

  return (
    <motion.div
      className="cursor-pointer"
      initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      <div
        className="relative p-5 md:p-6 rounded-2xl overflow-hidden"
        style={{
          background: colorSet.bg,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: `1px solid ${colorSet.border}`,
          boxShadow:
            "0 4px 20px rgba(255,179,198,0.12), 0 1px 4px rgba(0,0,0,0.04)",
        }}
      >
        <div className="flex items-center gap-3">
          <motion.span
            className="text-2xl"
            animate={{ scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.4 }}
          >
            {reason.emoji}
          </motion.span>
          <div>
            <h3 className="text-base md:text-lg font-[family-name:var(--font-heading)] font-semibold text-text-primary">
              {reason.title}
            </h3>
            <span className="text-xs text-text-light font-[family-name:var(--font-handwritten)]">
              Tap to read why 💕
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ReasonModal({ reason, onClose }) {
  const colorSet = CARD_COLORS[reason.color] || CARD_COLORS.pink;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="max-w-md w-full rounded-2xl p-6 md:p-8 text-center relative overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: `1px solid ${colorSet.border}`,
          boxShadow: "0 8px 40px rgba(255,179,198,0.3)",
        }}
        initial={{ scale: 0.7, rotate: -8 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0.7, opacity: 0, rotate: 8 }}
        transition={{ type: "spring", damping: 18 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle glow */}
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `radial-gradient(circle at center, ${colorSet.bg}, transparent 70%)`,
          }}
        />

        <motion.span
          className="text-4xl block mb-3 relative z-10"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          {reason.emoji}
        </motion.span>

        <motion.h3
          className="text-lg md:text-xl font-[family-name:var(--font-heading)] font-semibold text-text-primary mb-4 relative z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {reason.title}
        </motion.h3>

        <motion.p
          className="text-sm md:text-base font-[family-name:var(--font-handwritten)] text-text-secondary leading-7 relative z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {reason.message}
        </motion.p>

        <motion.button
          onClick={onClose}
          className="mt-6 px-6 py-2 rounded-full text-sm font-[family-name:var(--font-handwritten)] cursor-pointer relative z-10"
          style={{
            background: colorSet.bg,
            border: `1px solid ${colorSet.border}`,
            color: "#7A6055",
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Close 🌸
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default function LoveReasons() {
  const [activeIdx, setActiveIdx] = useState(null);

  return (
    <section
      id="love-reasons"
      className="section-padding min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-lavender/15 via-cream to-pink-soft/20"
    >
      <motion.h2
        className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        The Little Things I Love 💕
      </motion.h2>
      <motion.p
        className="text-sm text-text-light font-[family-name:var(--font-handwritten)] text-center mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Tap a card to read my heart out
      </motion.p>

      <div className="w-full max-w-lg flex flex-col gap-4">
        {config.loveReasons.map((reason, idx) => (
          <ReasonCard
            key={idx}
            reason={reason}
            index={idx}
            onClick={() => setActiveIdx(idx)}
          />
        ))}
      </div>

      <AnimatePresence>
        {activeIdx !== null && (
          <ReasonModal
            reason={config.loveReasons[activeIdx]}
            onClose={() => setActiveIdx(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
