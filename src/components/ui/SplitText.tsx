"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: "words" | "lines";
  inView?: boolean;
}

export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
  mode = "words",
  inView = true,
}: SplitTextProps) {
  const reducedMotion = useReducedMotion();
  const tokens = mode === "lines" ? [text] : text.split(" ");

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {tokens.map((token, index) => (
        <span key={`${token}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "110%", opacity: 0 }}
            {...(inView
              ? {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, amount: "some" },
                }
              : {
                  animate: { y: "0%", opacity: 1 },
                })}
            transition={{
              duration: 0.65,
              delay: delay + index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {token}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
