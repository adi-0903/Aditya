"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Box, Layers, Play, Zap } from "lucide-react";
import { siteConfig } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";

const HERO_TELEMETRY = [
  {
    value: "98.2%",
    label: "CV Accuracy",
    Icon: Box,
  },
  {
    value: "12ms",
    label: "Inference Latency",
    Icon: Zap,
  },
  {
    value: "21",
    label: "MentIQ Microservices",
    Icon: Layers,
  },
];

function TechStackBadges({ onMore }: { onMore: () => void }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
        Tech Stack
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
        {/* Python */}
        <span
          title="Python"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/85 transition hover:border-[#ff7a1a]/60 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
            <path d="M11.9 2C8.9 2 9.1 3.3 9.1 3.3v1.4h3v.5H7.8S5.5 5 5.5 8.1c0 3.1 2 3 2 3h1.2V9.6s-.1-2 2-2h3.4s1.9 0 1.9-1.8V3.7S16.3 2 11.9 2zm-1.6 1.1c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z" />
            <path d="M12.1 22c3 0 2.8-1.3 2.8-1.3v-1.4h-3v-.5h4.3s2.3.2 2.3-2.9c0-3.1-2-3-2-3h-1.2v1.5s.1 2-2 2H9.9s-1.9 0-1.9 1.8v2.1S7.7 22 12.1 22zm1.6-1.1c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z" />
          </svg>
        </span>

        {/* Django */}
        <span
          title="Django"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] font-display text-sm font-black tracking-tight text-white/90 transition hover:border-[#ff7a1a]/60 hover:text-white"
        >
          dj
        </span>

        {/* React */}
        <span
          title="React"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/85 transition hover:border-[#ff7a1a]/60 hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4.5 w-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
          </svg>
        </span>

        {/* TypeScript */}
        <span
          title="TypeScript"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] font-mono text-xs font-bold text-white/90 transition hover:border-[#ff7a1a]/60 hover:text-white"
        >
          TS
        </span>

        {/* Next.js */}
        <span
          title="Next.js"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/90 transition hover:border-[#ff7a1a]/60 hover:text-white"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/75 font-display text-[10px] font-bold">
            N
          </span>
        </span>

        {/* PostgreSQL */}
        <span
          title="PostgreSQL"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/85 transition hover:border-[#ff7a1a]/60 hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4.5 w-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <ellipse cx="12" cy="6" rx="6.5" ry="2.6" />
            <path d="M5.5 6v6c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V6" />
            <path d="M5.5 12v6c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6v-6" />
          </svg>
        </span>

        <button
          type="button"
          onClick={onMore}
          className="px-2 py-1 font-sans text-xs text-white/70 transition-colors hover:text-[#ff8c24]"
        >
          + More
        </button>
      </div>
    </div>
  );
}

export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const roleLine = "AI Engineer / Full Stack Developer / Gen AI Artist";

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#050507] pt-20 text-white"
    >
      {/* Background 3D Marble Sculpture + Orbital Rings + Particle Wave Terrain */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/hero-sculpture.png"
          alt="Classical marble bust sculpture illuminated with golden-amber orbital rings"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-right"
        />

        {/* Subtle left-only vignette so text stays crisp without dimming the sculpture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/75 via-[34%] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050507]/90 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050507]/85 via-[#050507]/30 to-transparent"
        />

        {/* Subtle vertical architectural grid lines */}
        <div
          aria-hidden="true"
          className="mx-auto grid h-full max-w-7xl grid-cols-4 px-4 sm:px-8"
        >
          <div className="border-l border-white/[0.05]" />
          <div className="border-l border-white/[0.04]" />
          <div className="border-l border-white/[0.04]" />
          <div className="border-x border-white/[0.05]" />
        </div>

        {/* Bottom-left & bottom-right fiery amber corner glows (zero-cost radial gradients) */}
        <div
          aria-hidden="true"
          className="absolute -bottom-36 -left-36 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,102,0,0.34)_0%,transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -right-28 h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(255,115,0,0.34)_0%,transparent_68%)]"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-4 pb-6 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-12">
        {/* LEFT COLUMN: Pill + Display Headline + Role Line + Subcopy + 2 CTAs */}
        <div className="lg:col-span-6">
          {/* Open to Work Pill */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[11px] font-medium text-white/85">
              {siteConfig.availabilityNote}
            </span>
          </motion.div>

          {/* 3-Line Display Headline matching Image 2 */}
          <motion.h1
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 font-display text-[3rem] font-extrabold leading-[1.01] tracking-tight text-white sm:text-[4rem] lg:text-[4.45rem]"
          >
            <span className="block">I build</span>
            <span className="block">
              <span className="bg-gradient-to-r from-[#ffaa3b] via-[#ff7b1c] to-[#ff5500] bg-clip-text text-transparent">
                AI
              </span>{" "}
              products
            </span>
            <span className="block">
              that{" "}
              <span className="bg-gradient-to-r from-[#ffaa3b] via-[#ff7b1c] to-[#ff5500] bg-clip-text pr-2 italic text-transparent">
                ship.
              </span>
            </span>
          </motion.h1>

          {/* Monospace Role Line */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-5 flex items-center gap-2.5 font-mono text-xs sm:text-[13px]"
          >
            <span className="font-bold text-[#ff7a1a]">&gt;</span>
            <p className="text-white/90">{roleLine}</p>
          </motion.div>

          {/* Concise Supporting Description */}
          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-4 max-w-[440px] text-sm leading-relaxed text-white/70 sm:text-[15px]"
          >
            Shipping real-time computer vision, building scalable systems with
            Django &amp; Next.js, and creating stunning visuals with generative
            AI.
          </motion.p>

          {/* Two Action Buttons: Explore My Work + Watch Demo */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#projects");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff9f1c] to-[#ff6600] px-6 py-3 text-xs font-semibold text-white shadow-[0_8px_28px_rgba(255,107,0,0.45)] transition-transform hover:brightness-110 sm:text-[13px]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>

            {/* <MagneticButton
              href="#ai-studio"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#ai-studio");
              }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/40 px-5 py-2.5 text-xs font-medium text-white/90 backdrop-blur-md transition-colors hover:border-[#ff7a1a]/60 hover:text-white sm:text-[13px]">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-white/[0.06]">
                <Play
                  className="ml-0.5 h-2.5 w-2.5 fill-current text-white"
                  aria-hidden="true"
                />
              </span>
              <span>Watch Demo</span>
            </MagneticButton> */}
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Compact Smoked Glass Telemetry Card on Far Right */}
        <div className="flex items-end justify-start lg:col-span-6 lg:justify-end lg:self-center lg:pt-16">
          <motion.aside
            aria-label="Key engineering metrics"
            initial={reducedMotion ? undefined : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[230px] rounded-2xl border border-white/15 bg-black/35 px-5 py-5 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md"
          >
            <div className="space-y-4">
              {HERO_TELEMETRY.map(({ value, label, Icon }) => (
                <div key={label} className="flex items-center gap-3.5">
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#ff8326]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg font-bold leading-tight text-white">
                      {value}
                    </p>
                    <p className="mt-0.5 font-sans text-[11px] text-white/60">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Bottom Hero Footer Bar: Tech Stack Icons (left) + Scroll to Explore (right) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-6 pt-2 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/12 pt-4">
          <TechStackBadges onMore={() => scrollTo("#skills")} />

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#about");
            }}
            aria-label="Scroll down to About section"
            className="group inline-flex items-center gap-3 text-xs text-white/75 transition-colors hover:text-white"
          >
            <span className="relative flex h-7 w-4.5 items-start justify-center rounded-full border border-white/65 px-1.5 py-1.5">
              <motion.span
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, 6, 0], opacity: [1, 0.4, 1] }
                }
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-0.5 rounded-full bg-white"
              />
            </span>
            <span className="font-sans text-xs">Scroll to explore</span>
            <span
              aria-hidden="true"
              className="hidden h-px w-8 bg-gradient-to-r from-[#ff7a1a]/60 to-transparent sm:inline-block"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
