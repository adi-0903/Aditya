"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { ArtPiece } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ArtLightboxProps {
  piece: ArtPiece | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestReel: (piece: ArtPiece) => void;
}

export function ArtLightbox({
  piece,
  onClose,
  onPrev,
  onNext,
  onRequestReel,
}: ArtLightboxProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!piece) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [piece, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {piece && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: reducedMotion ? 0 : 0.28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border bg-bg p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {piece.code} · {piece.category} · {piece.durationOrSpec}
                  </span>
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-fg"
                >
                  {piece.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-muted">
                  {piece.client}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous NDA vault entry"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next NDA vault entry"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close vault breakdown"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Redacted NDA Vault Slate */}
            <div className="relative mt-5 aspect-[16/8] w-full overflow-hidden rounded-2xl border border-border bg-[#09090b]">
              <Image
                src={piece.image}
                alt={piece.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover opacity-40 blur-[12px] scale-110"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 px-6 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-black/75 px-4 py-2">
                  <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
                    {piece.ndaStatus}
                  </span>
                </div>
                <p className="mt-3 max-w-lg text-xs sm:text-sm text-white/80">
                  {piece.deliverable}
                </p>
              </div>
            </div>

            {/* Production & Pipeline Breakdown */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-surface/65 p-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Creative Direction</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg/90">
                  {piece.promptNote}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface/65 p-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pipeline &amp; Continuity Workflow</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg/90">
                  {piece.workflowNote}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div className="flex flex-wrap gap-2">
                {piece.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-fg"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onRequestReel(piece)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-accent-fg transition-transform hover:brightness-110"
              >
                <span>Request Private Walkthrough</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
