"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const futureMemories = [
  { title: "Our First Meeting ⏳", message: "Waiting for the day...", caption: "A moment I've played in my head a thousand times ✨" },
  { title: "Our First Picture 📸", message: "To be captured...", caption: "This frame is reserved for just you and me 💕" },
  { title: "Our First Date 🌹", message: "Soon...", caption: "Counting the days until this becomes real 🤍" },
  { title: "Endless Memories ♾️", message: "Forever to go...", caption: "The best is yet to come 🥰" },
];

function EmptyPolaroidCard({ item, index }) {
  const rotation = (index % 2 === 0 ? 1 : -1) * (1.5 + (index % 3));

  return (
    <motion.div
      className="flex-shrink-0 w-64 md:w-72"
      initial={{ opacity: 0, y: 40, rotate: rotation * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ scale: 1.05, rotate: 0, y: -8 }}
    >
      <h3 className="text-center font-bold text-[#E05A82] text-lg md:text-xl mb-3 font-[family-name:var(--font-heading)] drop-shadow-sm">
        {item.title}
      </h3>
      <div
        className="bg-white p-3 pb-16 rounded-sm shadow-lg relative"
        style={{
          boxShadow: "0 4px 20px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.06)",
        }}
      >
        <div className="relative w-full aspect-square bg-gradient-to-br from-pink-soft/10 to-lavender/10 border-2 border-dashed border-pink-deep/30 rounded-sm overflow-hidden flex flex-col items-center justify-center p-4 transition-all duration-300 hover:border-pink-deep/60 hover:bg-pink-soft/20">
          <motion.span 
            className="text-4xl mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🤍
          </motion.span>
          <p className="text-center font-[family-name:var(--font-handwritten)] text-pink-dark text-xl opacity-80">
            {item.message}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 flex items-center justify-center px-4">
          <p className="text-center text-xs md:text-sm font-[family-name:var(--font-body)] text-text-secondary font-medium tracking-wide line-clamp-2">
            {item.caption}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SweetMemories() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <section
      id="sweet-memories"
      className="section-padding min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-lavender/15 via-warm-white to-pink-soft/20"
    >
      <motion.h2
        className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Our Sweet Memories
      </motion.h2>
      <motion.p
        className="text-sm md:text-base text-text-light font-[family-name:var(--font-handwritten)] text-center mb-10 max-w-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        These frames are empty right now, waiting for the beautiful day we finally meet...
      </motion.p>

      {/* Carousel */}
      <div className="relative w-full max-w-4xl">
        {/* Navigation arrows (desktop) */}
        {canScrollLeft && (
          <motion.button
            onClick={() => scroll(-1)}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass items-center justify-center shadow-md cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
          >
            ←
          </motion.button>
        )}
        {canScrollRight && (
          <motion.button
            onClick={() => scroll(1)}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass items-center justify-center shadow-md cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
          >
            →
          </motion.button>
        )}

        {/* Scrollable area */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-4 md:px-12 py-8 snap-x snap-mandatory"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {futureMemories.map((item, i) => (
            <div key={i} className="snap-center">
              <EmptyPolaroidCard item={item} index={i} />
            </div>
          ))}
        </div>

        {/* Scroll hint for mobile */}
        <motion.p
          className="text-xs text-text-light text-center mt-2 md:hidden font-[family-name:var(--font-handwritten)]"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Swipe to see more →
        </motion.p>
      </div>
    </section>
  );
}
