"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Film,
  Flame,
  LayoutGrid,
  Play,
  Sparkles,
  Wand2,
} from "lucide-react";
import { ArtPiece, artPieces } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArtLightbox } from "@/components/sections/ArtLightbox";

interface CardPresentation {
  displayTitle: string;
  badgeLabel: string;
  shortDescription: string;
  compactTags: string[];
  primaryLabel: string;
  image: string;
  imageAlt: string;
}

const CARD_META: Record<string, CardPresentation> = {
  "teevra-nda-microdrama": {
    displayTitle: "AI Microdrama & Cinematic Storytelling",
    badgeLabel: "Cinematic Storytelling",
    shortDescription:
      "Character consistency and immersive AI scenes for multi-episode visual storytelling.",
    compactTags: ["Storytelling", "Character Lock", "Cinematic AI"],
    primaryLabel: "Watch Film",
    image: "/images/creative-lab-preview.jpg",
    imageAlt: "Cinematic dark film frames for AI microdrama storytelling",
  },
  "teevra-nda-banking-ads": {
    displayTitle: "Commercial AI Advertisements",
    badgeLabel: "Commercial Campaigns",
    shortDescription:
      "High-end AI visuals for national banking campaigns and brand-compliant ads.",
    compactTags: ["BFSI Ads", "Brand Campaigns", "Firefly"],
    primaryLabel: "Inspect Ad",
    image: "/images/art/teevra-02.svg",
    imageAlt: "Commercial AI advertisement preview plate for national banking campaigns",
  },
  "teevra-nda-d2c-variants": {
    displayTitle: "Product & D2C Campaigns",
    badgeLabel: "Product Campaigns",
    shortDescription:
      "Product-focused AI visuals and multi-variant motion concepts for D2C platforms.",
    compactTags: ["Product Visuals", "Ad Variants", "Motion"],
    primaryLabel: "Inspect Suite",
    image: "/images/art/teevra-04.svg",
    imageAlt: "Multi-variant D2C product ad campaign preview plate",
  },
  "teevra-nda-corporate-films": {
    displayTitle: "Corporate & Brand Films",
    badgeLabel: "Corporate Films",
    shortDescription:
      "Executive corporate storytelling, keynote openers, and campaign visuals for brands.",
    compactTags: ["Corporate", "Brand Film", "Social Media"],
    primaryLabel: "Inspect Film",
    image: "/images/art/teevra-03.svg",
    imageAlt: "Corporate and brand film campaign preview plate",
  },
};

const STUDIO_STATS = [
  { value: "03+", label: "AI Productions", Icon: Film },
  { value: "10+", label: "Episodes", Icon: Play },
  { value: "04", label: "Project Categories", Icon: LayoutGrid },
];

const PIPELINE_TOOLS = [
  { name: "Higgsfield", symbol: "H" },
  { name: "Midjourney", symbol: "MJ" },
  { name: "Adobe Firefly", symbol: "Af" },
  { name: "Flux", symbol: "Fx" },
  { name: "Kling", symbol: "Kl" },
];

export function AiStudio() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);

  const selectedIndex =
    selectedPieceId !== null
      ? artPieces.findIndex((p) => p.id === selectedPieceId)
      : -1;
  const selectedPiece =
    selectedIndex >= 0 ? (artPieces[selectedIndex] ?? null) : null;

  const handlePrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + artPieces.length) % artPieces.length;
    setSelectedPieceId(artPieces[prevIdx]?.id ?? null);
  };

  const handleNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % artPieces.length;
    setSelectedPieceId(artPieces[nextIdx]?.id ?? null);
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
      className="relative overflow-hidden bg-[#050507] text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/images/projects/Golden Particle Portrait in Shadow.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/70 via-[#050507]/20 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#050507] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050507] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pb-6 pt-20 sm:px-7 lg:pb-5 lg:pt-[76px]">
        <div className="max-w-[540px]">
          <div className="flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-white/75 sm:text-[11px]">
            <span className="h-2 w-2 rounded-full bg-[#ff7a1a] shadow-[0_0_10px_#ff7a1a]" />
            <span>Projects</span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-[#ff7a1a]/75 to-white/25"
            />
            <span className="text-white/60">Teevra Studios</span>
          </div>

          <h2
            id="ai-studio-heading"
            className="mt-2 font-display text-[2.45rem] font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-[3.1rem] lg:text-[3.35rem]"
          >
            <span className="block text-white">AI Studio</span>
            <span className="block text-[#ff6f1e] drop-shadow-[0_0_26px_rgba(255,111,30,0.4)]">
              Projects
            </span>
          </h2>

          <p className="mt-2.5 text-[12.5px] text-white/75 sm:text-[13px]">
            <span className="font-semibold text-white">Generative AI Artist</span>
            <span className="mx-2 text-white/35">·</span>
            <span>Teevra Studios</span>
            <span className="mx-2 text-white/35">·</span>
            <span>May – September 2026</span>
          </p>

          <p className="mt-2 max-w-[440px] text-[12px] leading-snug text-white/60 sm:text-[12.5px]">
            A collection of AI-powered visual productions I contributed to,
            spanning cinematic storytelling, AI advertisements, product visuals
            and corporate campaigns.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-[#ff7a1a]/38 bg-[linear-gradient(95deg,rgba(22,13,8,0.88)_0%,rgba(12,10,9,0.86)_50%,rgba(22,13,8,0.88)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_12px_34px_-18px_rgba(255,110,20,0.3)] backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STUDIO_STATS.map(({ value, label, Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3.5 px-5 py-3 sm:py-3.5"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ff7a1a]/30 bg-[#ff7a1a]/[0.08] text-[#ff8430]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {value}
                </p>
                <p className="text-[11px] text-white/58">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          {artPieces.map((piece, idx) => {
            const meta = CARD_META[piece.id];
            const title = meta?.displayTitle ?? piece.title;
            const badge = meta?.badgeLabel ?? piece.category;
            const desc = meta?.shortDescription ?? piece.deliverable;
            const tags = meta?.compactTags ?? piece.tools.slice(0, 3);
            const primaryLabel = meta?.primaryLabel ?? "Inspect Pipeline";
            const imgSrc = meta?.image ?? piece.image;
            const imgAlt = meta?.imageAlt ?? piece.imageAlt;

            return (
              <motion.article
                key={piece.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.36,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedPieceId(piece.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPieceId(piece.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${title}`}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#ff7a1a]/30 bg-[linear-gradient(110deg,rgba(16,12,10,0.92)_0%,rgba(10,9,9,0.9)_62%,rgba(18,11,8,0.92)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_34px_-22px_rgba(0,0,0,0.95)] backdrop-blur-md transition-all duration-300 hover:border-[#ff8e3a]/70 hover:shadow-[0_0_26px_rgba(255,115,24,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a1a] sm:flex-row"
              >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0b0a09] sm:aspect-auto sm:h-[172px] sm:w-[45%]">
                  <Image
                    src={imgSrc}
                    alt={imgAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-[#0c0a09]/85"
                  />
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur-md">
                    <Play
                      className="h-2.5 w-2.5 fill-[#ff7a1a] text-[#ff7a1a]"
                      aria-hidden="true"
                    />
                    <span>{badge}</span>
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-4">
                  <div>
                    <h3 className="line-clamp-2 font-display text-[1.05rem] font-semibold leading-[1.18] tracking-[-0.01em] text-white sm:text-[1.12rem]">
                      {title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-[1.38] text-white/60">
                      {desc}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/14 bg-white/[0.04] px-2.5 py-[2px] text-[9.5px] font-medium text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-white/85 transition-colors group-hover:text-white">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#ff7a1a]/55 bg-[#ff7a1a]/15 text-[#ff8f3a]">
                        <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                      </span>
                      <span>{primaryLabel}</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRequestPrivateReel(piece);
                      }}
                      className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#ff7a1a]/50 bg-[#140c07]/80 px-3 text-[11px] font-medium text-[#ffb074] transition-all hover:border-[#ff9d4d] hover:bg-[#ff7a1a]/20 hover:text-white"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-3.5 flex flex-col gap-3 rounded-2xl border border-[#ff7a1a]/28 bg-[linear-gradient(95deg,rgba(18,12,8,0.88)_0%,rgba(10,9,8,0.86)_52%,rgba(22,13,8,0.88)_100%)] px-4 py-3 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-6 w-[3px] rounded-full bg-[#ff7a1a]"
            />
            <span className="whitespace-nowrap text-[12px] font-medium text-white/85">
              Tools &amp; Creative Pipeline
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:border-x lg:border-white/10 lg:px-6">
            {PIPELINE_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col items-center gap-0.5 text-center"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-white/[0.05] font-mono text-[10px] font-bold text-white/90">
                  {tool.name === "Adobe Firefly" ? (
                    <Flame className="h-3.5 w-3.5 text-[#ff8430]" aria-hidden="true" />
                  ) : tool.name === "Flux" ? (
                    <Wand2 className="h-3.5 w-3.5 text-white/85" aria-hidden="true" />
                  ) : (
                    tool.symbol
                  )}
                </span>
                <span className="text-[9.5px] text-white/60">{tool.name}</span>
              </div>
            ))}
          </div>

          <p className="inline-flex items-center gap-2 text-[11px] leading-tight text-white/75">
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-[#ff8a36]"
              aria-hidden="true"
            />
            <span>AI-Powered Creativity, Real-World Impact.</span>
          </p>
        </div>
      </div>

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
