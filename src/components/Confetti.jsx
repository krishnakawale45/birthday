"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CONFETTI_COLORS = [
  "#FFB3C6", "#FFD6E0", "#E8D5F5", "#FF8FAB", "#D4A574",
  "#FFDAB9", "#D4F0E7", "#FFB4A2", "#E05A82", "#C9A8E8",
];

function ConfettiPiece({ color, delay, startX, startY }) {
  const endX = startX + (Math.random() - 0.5) * 400;
  const endY = startY + 300 + Math.random() * 400;
  const rotation = Math.random() * 1080 - 540;
  const size = 6 + Math.random() * 8;
  const isCircle = Math.random() > 0.5;

  return (
    <motion.div
      className="fixed pointer-events-none z-[60]"
      initial={{
        x: startX,
        y: startY,
        opacity: 1,
        rotate: 0,
        scale: 1,
      }}
      animate={{
        x: endX,
        y: endY,
        opacity: 0,
        rotate: rotation,
        scale: [1, 1.2, 0.8, 0],
      }}
      transition={{
        duration: 2 + Math.random() * 2,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      style={{
        width: isCircle ? size : size * 0.6,
        height: isCircle ? size : size * 1.5,
        backgroundColor: color,
        borderRadius: isCircle ? "50%" : "2px",
      }}
    />
  );
}

export default function Confetti({ isActive, originX = "50%", originY = "40%" }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (isActive) {
      const newPieces = Array.from({ length: 60 }, (_, i) => ({
        id: `confetti-${Date.now()}-${i}`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: Math.random() * 0.5,
        startX: (typeof window !== "undefined" ? window.innerWidth : 500) * (parseFloat(originX) / 100),
        startY: (typeof window !== "undefined" ? window.innerHeight : 400) * (parseFloat(originY) / 100),
      }));
      setPieces(newPieces);

      const timer = setTimeout(() => setPieces([]), 5000);
      return () => clearTimeout(timer);
    }
  }, [isActive, originX, originY]);

  return (
    <AnimatePresence>
      {pieces.map((piece) => (
        <ConfettiPiece key={piece.id} {...piece} />
      ))}
    </AnimatePresence>
  );
}
