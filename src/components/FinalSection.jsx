"use client";
import { motion } from "framer-motion";
import config from "@/config";

export default function FinalSection({ onReplay }) {
  return (
    <section
      id="final"
      className="section-padding min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-soft/30 via-blush to-warm-white relative overflow-hidden"
    >
      {/* Animated background petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl md:text-3xl opacity-30 drop-shadow-md"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, -20, 0],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 8 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          >
            {["🩺", "💊", "🩹", "💉", "✨", "❤️"][i % 6]}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center max-w-lg mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Decorative elements */}
        <motion.div
          className="flex justify-center gap-3 mb-6"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          {["👩‍⚕️", "🩺", "✨", "💊", "💖"].map((emoji, i) => (
            <motion.span
              key={i}
              className="text-xl md:text-2xl"
              animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Main title */}
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-[family-name:var(--font-heading)] font-bold text-gradient-pink leading-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        > 
          Happiest Birthday Dr. Sakshi 🩺💖
        </motion.h2>

        {/* Doctor Theme Image */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <img 
            src="/doctor_stethoscope.png" 
            alt="Doctor Theme" 
            className="w-48 h-48 md:w-56 md:h-56 object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
          />
        </motion.div>

        {/* Message card */}
        <motion.div
          className="card-romantic p-6 md:p-8 mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-lg md:text-xl font-[family-name:var(--font-handwritten)] text-text-primary leading-8">
            {config.finalMessage.line1}
            <br />
            {config.finalMessage.line2}
            <br />
            {config.finalMessage.line3}
          </p>
        </motion.div>

        {/* Animated hearts row */}
        <motion.div
          className="flex justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              className="text-2xl"
              animate={{
                scale: [1, 1.3, 1],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              ❤️
            </motion.span>
          ))}
        </motion.div>

        {/* Replay button */}
        <motion.button
          onClick={onReplay}
          className="relative px-8 py-4 rounded-full bg-gradient-to-r from-pink-deep to-pink-dark text-white font-[family-name:var(--font-heading)] font-medium text-lg shadow-lg cursor-pointer overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5, duration: 0.6 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 8px 30px rgba(224, 90, 130, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          id="replay-btn"
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ["-200%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative z-10">Replay The Surprise 🔄</span>
        </motion.button>

        {/* Footer note */}
        <motion.p
          className="text-xs text-text-light font-[family-name:var(--font-handwritten)] mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2 }}
        >
         💕 Made with all my love, just for you — by your Omkar.
        </motion.p>
      </motion.div>
    </section>
  );
}
