"use client";
import { motion } from "framer-motion";
import config from "@/config";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="section-padding min-h-screen flex flex-col items-center bg-gradient-to-b from-pink-soft/20 via-warm-white to-cream"
    >
      <motion.h2
        className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-center text-gradient-pink font-bold mb-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Our Story ✨
      </motion.h2>
      <motion.p
        className="text-sm text-text-light font-[family-name:var(--font-handwritten)] text-center mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Every chapter with you is my favorite
      </motion.p>

      {/* Timeline */}
      <div className="relative max-w-2xl w-full mx-auto">
        {/* Center line */}
        <div className="absolute left-6 md:left-1/2 md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-medium via-lavender-dark to-pink-deep" />

        {config.timelineEvents.map((event, i) => {
          const isLeft = i % 2 === 0;

          return (
            <motion.div
              key={i}
              className={`relative flex items-start mb-12 ${
                /* Mobile: always right of the line, Desktop: alternate */
                "pl-14 md:pl-0"
              } ${
                isLeft
                  ? "md:flex-row md:pr-[calc(50%+24px)]"
                  : "md:flex-row-reverse md:pl-[calc(50%+24px)]"
              }`}
              initial={{ opacity: 0, x: isLeft ? -30 : 30, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {/* Dot on line */}
              <motion.div
                className="absolute left-4 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-r from-pink-deep to-lavender-dark border-3 border-white shadow-md z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-pink-deep/30"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              {/* Card */}
              <motion.div
                className="card-romantic p-4 md:p-5 w-full"
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{event.emoji}</span>
                  <span className="text-xs text-text-light font-[family-name:var(--font-body)]">
                    {event.date}
                  </span>
                </div>
                <h3 className="text-base md:text-lg font-[family-name:var(--font-heading)] font-semibold text-text-primary mb-1">
                  {event.title}
                </h3>
                <p className="text-sm text-text-secondary font-[family-name:var(--font-handwritten)] leading-relaxed">
                  {event.description}
                </p>
              </motion.div>
            </motion.div>
          );
        })}

        {/* End heart */}
        <motion.div
          className="absolute left-4 md:left-1/2 -translate-x-1/2 bottom-0"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring" }}
        >
          <motion.span
            className="text-2xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            💗
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
