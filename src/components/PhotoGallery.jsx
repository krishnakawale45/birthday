"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import config from "@/config";

/* ─── Polaroid Photo Card ─── */
function PolaroidCard({ item, index, onClick }) {
  const rotation = (index % 2 === 0 ? 1 : -1) * (1.5 + (index % 3));

  return (
    <motion.div
      className="flex-shrink-0 w-64 md:w-72 cursor-pointer"
      initial={{ opacity: 0, y: 40, rotate: rotation * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ scale: 1.05, rotate: 0, y: -8 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(index)}
    >
      {item.title && (
        <h3 className="text-center font-bold text-[#E05A82] text-lg md:text-xl mb-3 font-[family-name:var(--font-heading)] drop-shadow-sm">
          {item.title}
        </h3>
      )}
      <div
        className="bg-white p-3 pb-16 rounded-sm shadow-lg relative"
        style={{
          boxShadow: "0 4px 20px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.06)",
        }}
      >
        <div className="relative w-full aspect-square bg-pink-soft/30 rounded-sm overflow-hidden">
          <Image
            src={item.src}
            alt={item.caption}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 256px, 288px"
            unoptimized
          />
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

/* ─── Video Card ─── */
function VideoCard({ item, index, onClick }) {
  const rotation = (index % 2 === 0 ? 1 : -1) * (1.5 + (index % 3));
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="flex-shrink-0 w-64 md:w-72 cursor-pointer"
      initial={{ opacity: 0, y: 40, rotate: rotation * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ scale: 1.05, rotate: 0, y: -8 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(index)}
      onMouseEnter={() => {
        setIsHovered(true);
        videoRef.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
    >
      {item.title && (
        <h3 className="text-center font-bold text-[#E05A82] text-lg md:text-xl mb-3 font-[family-name:var(--font-heading)] drop-shadow-sm">
          {item.title}
        </h3>
      )}
      <div
        className="bg-white p-3 pb-16 rounded-sm shadow-lg relative"
        style={{
          boxShadow: "0 4px 20px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.06)",
        }}
      >
        {/* Video container */}
        <div className="relative w-full aspect-square bg-pink-soft/30 rounded-sm overflow-hidden">
          <video
            ref={videoRef}
            src={item.src}
            className="absolute inset-0 w-full h-full object-cover"
            muted
            loop
            playsInline
            preload="metadata"
          />
          {/* Play icon overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-black/10"
            animate={{ opacity: isHovered ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 4px 16px rgba(224,90,130,0.25)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#E05A82">
                <polygon points="8,4 20,12 8,20" />
              </svg>
            </div>
          </motion.div>
          {/* Video badge */}
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-medium text-white bg-pink-deep/80 backdrop-blur-sm">
            🎬 Video
          </div>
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

/* ─── Lightbox (Photo) ─── */
function PhotoLightbox({ item, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-lg w-full bg-white p-3 pb-14 rounded-sm shadow-2xl"
        initial={{ scale: 0.8, rotate: -3 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full aspect-square bg-pink-soft/30 rounded-sm overflow-hidden">
          <Image
            src={item.src}
            alt={item.caption}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 90vw, 512px"
            unoptimized
          />
        </div>
        <p className="absolute bottom-4 left-4 right-4 text-center text-sm md:text-base font-[family-name:var(--font-handwritten)] text-text-secondary">
          {item.caption}
        </p>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-pink-deep text-white flex items-center justify-center shadow-lg cursor-pointer text-sm"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ─── Lightbox (Video) ─── */
function VideoLightbox({ item, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl"
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "linear-gradient(135deg, rgba(255,214,224,0.15), rgba(232,213,245,0.15))",
        }}
      >
        {/* Video player */}
        <div className="relative w-full bg-black rounded-t-2xl overflow-hidden" style={{ aspectRatio: "auto" }}>
          <video
            src={item.src}
            className="w-full max-h-[70vh] object-contain"
            controls
            autoPlay
            playsInline
            style={{ display: "block" }}
          />
        </div>

        {/* Caption bar */}
        <div className="bg-white px-5 py-4 rounded-b-2xl">
          <p className="text-center text-sm md:text-base font-[family-name:var(--font-handwritten)] text-text-secondary">
            {item.caption}
          </p>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-pink-deep text-white flex items-center justify-center shadow-lg cursor-pointer text-sm z-10"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Gallery ─── */
export default function PhotoGallery() {
  const [selectedIdx, setSelectedIdx] = useState(null);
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

  const selectedItem = selectedIdx !== null ? config.gallery[selectedIdx] : null;

  return (
    <section
      id="gallery"
      className="section-padding min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-cream via-warm-white to-lavender/15"
    >
      <motion.h2
        className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Sakshi Through My Eyes 
      </motion.h2>
      <motion.p
        className="text-sm md:text-base text-text-light font-[family-name:var(--font-handwritten)] text-center mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Every picture tells a story, and every story begins with you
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
          className="flex gap-6 overflow-x-auto px-4 md:px-12 py-4 snap-x snap-mandatory"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {config.gallery.map((item, i) => (
            <div key={i} className="snap-center">
              {item.type === "video" ? (
                <VideoCard
                  item={item}
                  index={i}
                  onClick={setSelectedIdx}
                />
              ) : (
                <PolaroidCard
                  item={item}
                  index={i}
                  onClick={setSelectedIdx}
                />
              )}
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

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && selectedItem.type === "video" && (
          <VideoLightbox
            item={selectedItem}
            onClose={() => setSelectedIdx(null)}
          />
        )}
        {selectedItem && selectedItem.type !== "video" && (
          <PhotoLightbox
            item={selectedItem}
            onClose={() => setSelectedIdx(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
