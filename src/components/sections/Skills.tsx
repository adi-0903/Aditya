"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  Cpu,
  Layers,
  Smartphone,
} from "lucide-react";
import {
  CapabilityGroup,
  capabilitiesData,
} from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitText } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger);

function CapabilityIcon({ id }: { id: CapabilityGroup["id"] }) {
  if (id === "ai") return <Cpu className="h-5 w-5" aria-hidden="true" />;
  if (id === "fullstack")
    return <Layers className="h-5 w-5" aria-hidden="true" />;
  if (id === "mobile-realtime")
    return <Smartphone className="h-5 w-5" aria-hidden="true" />;
  return <Clapperboard className="h-5 w-5" aria-hidden="true" />;
}

function SpotlightCapabilityCard({
  group,
  isExpanded,
  onToggle,
  onHoverOpen,
  onHoverClose,
}: {
  group: CapabilityGroup;
  isExpanded: boolean;
  onToggle: () => void;
  onHoverOpen: () => void;
  onHoverClose: () => void;
}) {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
    onHoverClose();
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onMouseEnter={onHoverOpen}
      onMouseLeave={handlePointerLeave}
      className={`cap-bento-card group relative overflow-hidden rounded-3xl border border-border bg-surface/70 p-6 sm:p-8 transition-colors duration-300 hover:border-accent/50 ${group.spanClass}`}
    >
      {/* Cursor-tracking Spotlight Radial Glow */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 92, 40, 0.14), transparent 70%)`,
          opacity: spotlight.active && !reducedMotion ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-accent/15 text-accent">
                <CapabilityIcon id={group.id} />
              </span>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-fg">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {group.outcome}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              aria-label={`${isExpanded ? "Collapse" : "Expand"} ${group.title} proof projects`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg/80 text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  isExpanded ? "rotate-180 text-accent" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Tool Chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {group.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-border bg-bg/80 px-3 py-1 font-mono text-[11px] text-fg/90"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Proof List Linked to Projects */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-6 space-y-2.5 border-t border-border pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Proof in Production
                </p>
                {group.proofs.map((proof) => (
                  <a
                    key={proof.summary}
                    href={proof.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(proof.href);
                    }}
                    className="group/proof flex items-start justify-between gap-3 rounded-2xl border border-border bg-bg/70 px-4 py-3 text-xs leading-relaxed text-fg/90 transition-colors hover:border-accent/60"
                  >
                    <span>{proof.summary}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                      <span>{proof.projectLabel}</span>
                      <ArrowUpRight
                        className="h-3 w-3 transition-transform group-hover/proof:translate-x-0.5 group-hover/proof:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isExpanded && (
          <button
            type="button"
            onClick={onToggle}
            className="mt-5 inline-flex items-center gap-1.5 self-start font-mono text-[11px] text-muted transition-colors hover:text-accent"
          >
            <span>Hover or click to see {group.proofs.length} shipped examples</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}

export function Skills() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const processLineRef = useRef<HTMLDivElement | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>("ai");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Stagger bento capability cards with blur-to-sharp reveal
      gsap.fromTo(
        ".cap-bento-card",
        { opacity: 0, y: 26, scale: 0.96, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "filter",
          scrollTrigger: {
            trigger: ".cap-bento-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      // Draw-on-scroll process line (Understand -> Design -> Build -> Ship)
      if (processLineRef.current) {
        gsap.fromTo(
          processLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-strip",
              start: "top 82%",
              end: "top 45%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const rowOneItems = [
    ...capabilitiesData.marqueeRowOne,
    ...capabilitiesData.marqueeRowOne,
  ];
  const rowTwoItems = [
    ...capabilitiesData.marqueeRowTwo,
    ...capabilitiesData.marqueeRowTwo,
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
          {capabilitiesData.eyebrow}
        </p>

        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2
            id="skills-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg"
          >
            <SplitText text={capabilitiesData.headline} />
          </h2>
          <p className="max-w-md text-sm sm:text-base text-muted">
            {capabilitiesData.subcopy}
          </p>
        </div>

        {/* 1. Bento-Style 4 Capability Cards with Spotlight + Expandable Project Proofs */}
        <div className="cap-bento-grid mt-12 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {capabilitiesData.groups.map((group) => {
            const isExpanded = pinnedId === group.id || hoveredId === group.id;
            return (
              <SpotlightCapabilityCard
                key={group.id}
                group={group}
                isExpanded={isExpanded}
                onToggle={() =>
                  setPinnedId((prev) => (prev === group.id ? null : group.id))
                }
                onHoverOpen={() => setHoveredId(group.id)}
                onHoverClose={() =>
                  setHoveredId((prev) => (prev === group.id ? null : prev))
                }
              />
            );
          })}
        </div>

        {/* 2. Honest Animated Skill Meters (Proficiency Dots + Glowing Scroll-Fill Line) */}
        <div className="mt-14 rounded-3xl border border-border bg-surface/60 p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Proficiency Matrix
              </p>
              <p className="mt-1 text-sm text-muted">
                Honest production depth—from daily expert systems to active working knowledge.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 font-mono text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" /> Expert
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" /> Advanced
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-sky-400" /> Working knowledge
              </span>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilitiesData.skillMeters.map((item, idx) => {
              const badgeColor =
                item.level === "Expert"
                  ? "text-accent border-accent/35 bg-accent/10"
                  : item.level === "Advanced"
                  ? "text-amber-400 border-amber-400/35 bg-amber-400/10"
                  : "text-sky-400 border-sky-400/35 bg-sky-400/10";

              return (
                <div
                  key={item.name}
                  className="rounded-2xl border border-border bg-bg/75 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-fg">{item.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {item.category}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${badgeColor}`}
                    >
                      {item.level}
                    </span>
                  </div>

                  {/* Proficiency Dots */}
                  <div className="mt-3.5 flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1.5"
                      aria-label={`${item.name}: ${item.level} (${item.dots} of 5)`}
                    >
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <motion.span
                          key={dot}
                          initial={reducedMotion ? undefined : { scale: 0.4, opacity: 0.3 }}
                          whileInView={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{
                            duration: 0.3,
                            delay: reducedMotion ? 0 : idx * 0.05 + dot * 0.04,
                          }}
                          className={`h-2 w-2 rounded-full ${
                            dot <= item.dots ? "bg-accent" : "bg-border"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-muted">
                      {item.dots}/5
                    </span>
                  </div>

                  {/* Thin Glowing Scroll-Fill Line */}
                  <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-border">
                    <motion.div
                      initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.85,
                        delay: reducedMotion ? 0 : 0.1 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ width: `${item.progress}%` }}
                      className="h-full origin-left bg-accent shadow-[0_0_10px_var(--accent)]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. "How I Work" Mini Process Strip with Self-Drawing Line */}
        <div className="process-strip mt-14 rounded-3xl border border-border bg-surface/50 p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            How I Work
          </p>

          <div className="relative mt-6">
            {/* Static track + animated self-drawing connector line on desktop */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-5 hidden h-px bg-border lg:block"
            />
            <div
              ref={processLineRef}
              aria-hidden="true"
              className="absolute left-0 right-0 top-5 hidden h-[2px] origin-left bg-accent will-change-transform lg:block"
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {capabilitiesData.processSteps.map((step) => (
                <div key={step.index} className="relative flex flex-col">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent bg-bg font-mono text-xs font-bold text-accent">
                    {step.index}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Two-Row Opposite-Direction Marquee (Single Row on Mobile, Color on Hover) */}
      <div className="mt-14 space-y-0">
        <div className="marquee-track relative flex overflow-hidden border-y border-border bg-surface/40 py-4">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8 will-change-transform">
            {rowOneItems.map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="group/logo flex items-center gap-3 transition-colors"
              >
                <span
                  style={{ borderColor: logo.color, color: logo.color }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-bg font-mono text-[11px] font-bold grayscale opacity-65 transition-all duration-300 group-hover/logo:grayscale-0 group-hover/logo:opacity-100"
                >
                  {logo.badge}
                </span>
                <span className="font-display text-lg sm:text-2xl font-semibold text-fg/80 whitespace-nowrap transition-colors group-hover/logo:text-fg">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Second Row: Hidden on mobile (< sm) so mobile stays a clean single row */}
        <div className="marquee-track relative hidden overflow-hidden border-b border-border bg-surface/25 py-4 sm:flex">
          <div className="animate-marquee-reverse flex shrink-0 items-center gap-8 pr-8 will-change-transform">
            {rowTwoItems.map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="group/logo flex items-center gap-3 transition-colors"
              >
                <span
                  style={{ borderColor: logo.color, color: logo.color }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-bg font-mono text-[11px] font-bold grayscale opacity-65 transition-all duration-300 group-hover/logo:grayscale-0 group-hover/logo:opacity-100"
                >
                  {logo.badge}
                </span>
                <span className="font-display text-lg sm:text-2xl font-semibold text-fg/80 whitespace-nowrap transition-colors group-hover/logo:text-fg">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
