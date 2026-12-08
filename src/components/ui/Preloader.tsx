"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = reducedMotion ? 180 : 1550;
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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060608] px-6 text-[#f4f3ef]"
        >
          {/* Ambient warm glow behind logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#ff7300]/20 blur-[90px]"
          />

          {/* Portfolio AS Logo */}
          <motion.div
            initial={
              reducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.84, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mb-6"
          >
            <Image
              src="/images/as-logo.png"
              alt="Aditya Singhal AS Logo"
              width={275}
              height={150}
              priority
              className="h-auto w-36 object-contain drop-shadow-[0_0_28px_rgba(255,122,26,0.45)] sm:w-48"
            />
          </motion.div>

          {/* Animated Name Reveal */}
          <div className="relative overflow-hidden">
            <div className="flex flex-wrap justify-center gap-x-1 font-display text-xl font-bold tracking-[0.22em] sm:text-3xl">
              {letters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={
                    reducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: "110%" }
                  }
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.42,
                    delay: reducedMotion ? 0 : 0.12 + 0.035 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === " " ? "w-2.5 sm:w-4" : "inline-block"}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.p
            initial={reducedMotion ? { opacity: 0.7 } : { opacity: 0 }}
            animate={{ opacity: 0.68 }}
            transition={{ delay: reducedMotion ? 0 : 0.52, duration: 0.4 }}
            className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[#a1a1aa]"
          >
            AI &amp; Full-Stack Engineer
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
