"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "@/config";

export default function LetterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);
  const typingRef = useRef(null);

  useEffect(() => {
    if (isOpen && displayedText.length < config.letter.content.length) {
      typingRef.current = setTimeout(() => {
        setDisplayedText(config.letter.content.slice(0, displayedText.length + 1));
      }, 18);
      return () => clearTimeout(typingRef.current);
    } else if (isOpen && displayedText.length >= config.letter.content.length) {
      setIsTypingDone(true);
    }
  }, [isOpen, displayedText]);

  const skipTyping = () => {
    clearTimeout(typingRef.current);
    setDisplayedText(config.letter.content);
    setIsTypingDone(true);
  };

  return (
    <section
      id="letter"
      className="section-padding min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-soft/30 via-cream to-warm-white"
    >
      <motion.div
        className="max-w-lg w-full mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          A Letter For You 💌
        </motion.h2>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Envelope */
            <motion.div
              key="envelope"
              className="relative cursor-pointer mx-auto w-72 h-48 md:w-80 md:h-52"
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              exit={{ scale: 0.8, opacity: 0, rotateX: -30 }}
              transition={{ duration: 0.5 }}
            >
              {/* Envelope body */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-soft to-pink-medium rounded-2xl shadow-lg border border-pink-medium/30 overflow-hidden">
                {/* Envelope flap */}
                <div className="absolute top-0 left-0 right-0 h-1/2">
                  <svg viewBox="0 0 320 100" className="w-full" preserveAspectRatio="none">
                    <polygon
                      points="0,0 160,80 320,0"
                      fill="#FFB3C6"
                      stroke="#FF8FAB"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                {/* Heart seal */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <div className="w-14 h-14 bg-pink-dark rounded-full flex items-center justify-center shadow-md">
                    <span className="text-2xl">❤️</span>
                  </div>
                </motion.div>
                {/* Tap hint */}
                <motion.p
                  className="absolute bottom-3 left-0 right-0 text-center text-xs text-pink-dark/70 font-[family-name:var(--font-handwritten)]"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Tap to open ✨
                </motion.p>
              </div>
            </motion.div>
          ) : (
            /* Letter content */
            <motion.div
              key="letter"
              className="card-romantic p-6 md:p-8 mx-auto max-w-lg"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              style={{
                background: "linear-gradient(135deg, #FFFAF5 0%, #FFF5EE 50%, #FFF0F3 100%)",
                backgroundImage: `
                  linear-gradient(135deg, #FFFAF5 0%, #FFF5EE 50%, #FFF0F3 100%),
                  repeating-linear-gradient(transparent, transparent 27px, #FFD6E0 28px)
                `,
              }}
            >
              <motion.h3
                className="text-2xl md:text-3xl font-[family-name:var(--font-handwritten)] text-pink-dark text-center mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {config.letter.title}
              </motion.h3>

              <div
                className="text-sm md:text-base text-text-secondary font-[family-name:var(--font-body)] leading-7 md:leading-8 whitespace-pre-line relative"
                onClick={!isTypingDone ? skipTyping : undefined}
              >
                {displayedText}
                {!isTypingDone && (
                  <motion.span
                    className="inline-block w-0.5 h-4 bg-pink-dark ml-0.5 align-middle"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                )}
              </div>

              {!isTypingDone && (
                <motion.p
                  className="text-xs text-text-light text-center mt-4 font-[family-name:var(--font-handwritten)]"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Tap to skip typing ✨
                </motion.p>
              )}

              {isTypingDone && (
                <motion.div
                  className="mt-6 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <span className="text-3xl">💕</span>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
