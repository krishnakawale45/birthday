"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const HEART_EMOJIS = ["❤️", "💕", "💗", "💖", "🩷", "🤍"];
const PETAL_COLORS = ["#FFB3C6", "#FFD6E0", "#E8D5F5", "#FFDAB9", "#FFF0F3"];

function FloatingHeart({ delay, duration, startX }) {
  return (
    <motion.div
      className="fixed pointer-events-none z-[5]"
      style={{ left: `${startX}%` }}
      initial={{ y: "110vh", opacity: 0, rotate: 0 }}
      animate={{
        y: "-10vh",
        opacity: [0, 0.6, 0.6, 0],
        rotate: [0, 15, -15, 0],
        x: [0, 30, -20, 10, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <span className="text-base md:text-lg select-none">
        {HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)]}
      </span>
    </motion.div>
  );
}

function FallingPetal({ delay, startX, color }) {
  return (
    <motion.div
      className="fixed pointer-events-none z-[5]"
      style={{ left: `${startX}%` }}
      initial={{ y: "-5vh", opacity: 0, rotate: 0 }}
      animate={{
        y: "110vh",
        opacity: [0, 0.5, 0.5, 0],
        rotate: [0, 180, 360, 540, 720],
        x: [0, 40, -30, 20, -10],
      }}
      transition={{
        duration: 12 + Math.random() * 8,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
        <ellipse cx="10" cy="10" rx="6" ry="10" fill={color} opacity="0.6" />
      </svg>
    </motion.div>
  );
}

export default function FloatingElements() {
  const [mounted, setMounted] = useState(false);
  const [elements, setElements] = useState({ hearts: [], petals: [] });

  useEffect(() => {
    setMounted(true);
    const hearts = Array.from({ length: 6 }, (_, i) => ({
      id: `heart-${i}`,
      delay: i * 4 + Math.random() * 3,
      duration: 14 + Math.random() * 6,
      startX: Math.random() * 100,
    }));

    const petals = Array.from({ length: 8 }, (_, i) => ({
      id: `petal-${i}`,
      delay: i * 3 + Math.random() * 4,
      startX: Math.random() * 100,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));

    setElements({ hearts, petals });
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {elements.hearts.map((h) => (
        <FloatingHeart key={h.id} {...h} />
      ))}
      {elements.petals.map((p) => (
        <FallingPetal key={p.id} {...p} />
      ))}
    </div>
  );
}
