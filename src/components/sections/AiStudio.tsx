"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Clapperboard,
  Eye,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ArtPiece, aiStudioData, artPieces } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitText } from "@/components/ui/SplitText";
import { ArtLightbox } from "@/components/sections/ArtLightbox";

type CategoryFilter =
  | "All"
  | "AI Microdrama"
  | "Commercial Ads"
  | "Corporate & Social";

const categories: CategoryFilter[] = [
  "All",
  "AI Microdrama",
  "Commercial Ads",
  "Corporate & Social",
];

function VaultCard({
  piece,
  onInspect,
  onRequestReel,
}: {
  piece: ArtPiece;
  onInspect: (piece: ArtPiece) => void;
  onRequestReel: (piece: ArtPiece) => void;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      layout
      initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface/70 transition-colors hover:border-accent/55"
    >
      {/* Blurred / Vaulted NDA Preview Slate */}
      <button
        type="button"
        onClick={() => onInspect(piece)}
        data-cursor="art"
        aria-label={`Inspect ${piece.title} pipeline details`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090b] text-left"
      >
        <Image
          src={piece.image}
          alt={piece.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover opacity-45 blur-[10px] scale-110 transition-all duration-700 group-hover:opacity-55 group-hover:blur-[6px]"
        />

        {/* Subtle Diagonal NDA Pattern & Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/55"
        />

        {/* Top Vault Header */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
            <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>{piece.code}</span>
          </span>
          <span className="rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-[10px] font-semibold text-accent backdrop-blur-md">
            {piece.scopeBadge}
          </span>
        </div>

        {/* Center Redacted Vault Stamp */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/75 px-4 py-2 backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              {piece.ndaStatus}
            </span>
          </div>
          <p className="mt-2.5 font-mono text-[11px] text-white/70">
            Click to inspect pipeline &amp; continuity breakdown
          </p>
        </div>

        {/* Bottom Spec Bar */}
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[10px] text-white/75">
          <span>{piece.category}</span>
          <span>{piece.durationOrSpec}</span>
        </div>
      </button>

      {/* Card Body: Verified Specs + Actions */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
            {piece.client}
          </p>
          <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-fg">
            {piece.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {piece.deliverable}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {piece.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-border bg-bg/80 px-2.5 py-1 font-mono text-[10px] text-fg/90"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => onInspect(piece)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-4 py-2 font-mono text-xs text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inspect Pipeline</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestReel(piece)}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-fg transition-transform hover:brightness-110"
          >
            <span>Request Private Reel</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function AiStudio() {
  const { scrollTo } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);

  const filteredPieces =
    activeCategory === "All"
      ? artPieces
      : artPieces.filter((piece) => piece.category === activeCategory);

  const selectedIndex =
    selectedPieceId !== null
      ? filteredPieces.findIndex((p) => p.id === selectedPieceId)
      : -1;

  const selectedPiece =
    selectedIndex >= 0 ? filteredPieces[selectedIndex] ?? null : null;

  const handlePrev = () => {
    if (selectedIndex < 0 || filteredPieces.length === 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredPieces.length) % filteredPieces.length;
    setSelectedPieceId(filteredPieces[prevIdx]?.id ?? null);
  };

  const handleNext = () => {
    if (selectedIndex < 0 || filteredPieces.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredPieces.length;
    setSelectedPieceId(filteredPieces[nextIdx]?.id ?? null);
  };

  const handleRequestPrivateReel = (piece: ArtPiece) => {
    setSelectedPieceId(null);
    window.dispatchEvent(
      new CustomEvent("portfolio:prefill-contact", {
        detail: {
          subject: "Collaboration",
          message: `Hi Aditya, I'd like to request a private walkthrough of your NDA Teevra Studios work (${piece.code}: ${piece.title}).`,
        },
      })
    );
    scrollTo("#contact");
  };

  return (
    <section
      id="ai-studio"
      aria-labelledby="ai-studio-heading"
      className="mx-auto max-w-7xl border-t border-border px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Studio Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-accent">
            <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{aiStudioData.eyebrow}</span>
          </p>
          <h2
            id="ai-studio-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-fg"
          >
            <SplitText text={aiStudioData.headline} />
          </h2>
        </div>

        <p className="max-w-lg text-sm sm:text-base leading-relaxed text-muted">
          {aiStudioData.subcopy}
        </p>
      </div>

      {/* Verified Production Scale Strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {aiStudioData.highlights.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/65 px-5 py-4"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-fg">{item.value}</p>
            </div>
            <Sparkles
              className="h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter Teevra Studios NDA vault categories"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-accent bg-accent text-accent-fg font-semibold"
                    : "border-border bg-surface/60 text-muted hover:border-accent/50 hover:text-fg"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-2 font-mono text-xs text-muted">
          <Lock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Client reels shown live on 1-on-1 screening calls</span>
        </p>
      </div>

      {/* NDA Vault Grid */}
      <AnimatePresence mode="popLayout">
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredPieces.map((piece) => (
            <VaultCard
              key={piece.id}
              piece={piece}
              onInspect={(selected) => setSelectedPieceId(selected.id)}
              onRequestReel={handleRequestPrivateReel}
            />
          ))}
        </div>
      </AnimatePresence>

      <ArtLightbox
        piece={selectedPiece}
        onClose={() => setSelectedPieceId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onRequestReel={handleRequestPrivateReel}
      />
    </section>
  );
}
