"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import config from "@/config";

export default function SongSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = x / rect.width;
    audioRef.current.currentTime = percent * duration;
  };

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section
      id="song"
      className="section-padding min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-warm-white via-lavender/20 to-cream"
    >
      <audio ref={audioRef} src={config.song.audioSrc} preload="metadata" />

      <motion.div
        className="max-w-md w-full mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          The Eyes I Fell For
        </motion.h2>
        <motion.h2
          className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          ❤️
        </motion.h2>

        {/* Music Card */}
        <motion.div
          className="card-romantic p-5 md:p-6 relative overflow-hidden"
          whileHover={{ y: -4 }}
        >
          {/* Floating music notes */}
          {isPlaying && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {["♪", "♫", "♩", "♬"].map((note, i) => (
                <motion.span
                  key={i}
                  className="absolute text-pink-medium/40 text-lg"
                  style={{
                    left: `${20 + i * 20}%`,
                    bottom: "10%",
                  }}
                  animate={{
                    y: [0, -80, -120],
                    x: [0, (i % 2 === 0 ? 1 : -1) * 20],
                    opacity: [0, 0.6, 0],
                    rotate: [0, 20, -20],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.6,
                    ease: "easeOut",
                  }}
                >
                  {note}
                </motion.span>
              ))}
            </div>
          )}

          {/* Large Photo */}
          <motion.div
            className="relative w-full rounded-2xl overflow-hidden mb-5"
            style={{ aspectRatio: "16/10" }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Image
              src={config.song.albumArt}
              alt={`${config.song.title} — ${config.song.artist}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 448px"
              unoptimized
            />
            {/* Soft gradient overlay at the bottom */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(255,214,224,0.25) 0%, transparent 40%)",
              }}
            />
            {/* Pulsing play indicator on photo when playing */}
            {isPlaying && (
              <motion.div
                className="absolute bottom-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(8px)",
                }}
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-0.5 bg-pink-deep rounded-full"
                    animate={{ height: [3, 12, 3] }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: i * 0.12,
                      ease: "easeInOut",
                    }}
                  />
                ))}
                <span className="text-[10px] text-pink-dark font-medium ml-1">
                  Playing
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* Song Info */}
          <div className="text-center mb-5">
            <h3 className="text-lg md:text-xl font-[family-name:var(--font-heading)] font-semibold text-text-primary">
              {config.song.title}
            </h3>
            <p className="text-sm text-text-light font-[family-name:var(--font-handwritten)]">
              {config.song.artist}
            </p>
          </div>

          {/* Progress bar */}
          <div
            className="w-full h-1.5 bg-pink-soft rounded-full cursor-pointer mb-2 relative group"
            onClick={handleSeek}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-pink-medium to-pink-deep relative"
              style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-pink-deep shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          </div>

          {/* Time */}
          <div className="flex justify-between text-xs text-text-light mb-4">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Controls */}
          <div className="flex justify-center">
            <motion.button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-deep to-pink-dark flex items-center justify-center shadow-lg cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              id="song-play-btn"
            >
              {isPlaying ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <polygon points="8,4 20,12 8,20" />
                </svg>
              )}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
