"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = reducedMotion ? 180 : 1450;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const letters = siteConfig.name.toUpperCase().split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  y: "-100%",
                  transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090b] text-[#f4f3ef] px-6"
        >
          <div className="overflow-hidden">
            <div className="flex flex-wrap justify-center gap-x-1 font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-[0.18em]">
              {letters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "110%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    delay: reducedMotion ? 0 : 0.04 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === " " ? "w-3 sm:w-5" : "inline-block"}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.p
            initial={reducedMotion ? { opacity: 0.7 } : { opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: reducedMotion ? 0 : 0.45, duration: 0.4 }}
            className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-[#a1a1aa]"
          >
            AI &amp; Full-Stack Engineer
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
