"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import LetterSection from "@/components/LetterSection";
import SongSection from "@/components/SongSection";
import PhotoGallery from "@/components/PhotoGallery";
import LoveReasons from "@/components/LoveReasons";
import Timeline from "@/components/Timeline";
import SweetMemories from "@/components/SweetMemories";
import LoveCounter from "@/components/LoveCounter";
import FinalSection from "@/components/FinalSection";
import FloatingElements from "@/components/FloatingElements";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleStart = useCallback(() => {
    setShowContent(true);
    setTimeout(() => {
      document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      setShowContent(false);
    }, 600);
  }, []);

  return (
    <>
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {/* Main content */}
      {!isLoading && (
        <>
          {/* Floating elements (hearts + petals) */}
          <FloatingElements />

          {/* Hero section — always visible */}
          <HeroSection onStart={handleStart} />

          {/* Sections revealed after clicking "Open Your Surprise" */}
          <AnimatePresence>
            {showContent && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <LetterSection />
                <PhotoGallery />
                <LoveReasons />
                <SongSection />
                <Timeline />
                <SweetMemories />
                <LoveCounter />
                <FinalSection onReplay={handleReplay} />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
}
