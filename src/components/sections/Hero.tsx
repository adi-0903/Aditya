"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import { siteConfig } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";

function TypewriterRoles({ roles }: { roles: string[] }) {
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = roles[roleIndex] ?? "";
    let timeoutId: number;

    if (!deleting && charIndex < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setCharIndex((c) => c + 1);
      }, 48);
    } else if (!deleting && charIndex === currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setDeleting(true);
      }, 1500);
    } else if (deleting && charIndex > 0) {
      timeoutId = window.setTimeout(() => {
        setCharIndex((c) => c - 1);
      }, 26);
    } else {
      timeoutId = window.setTimeout(() => {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }, 180);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charIndex, deleting, reducedMotion, roleIndex, roles]);

  if (reducedMotion) {
    return (
      <p className="font-mono text-xs sm:text-sm text-fg">
        {roles.join(" · ")}
      </p>
    );
  }

  const activeText = (roles[roleIndex] ?? "").slice(0, charIndex);

  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
      <span className="font-semibold text-accent">&gt;_</span>
      <span className="font-medium text-fg" aria-live="polite">
        {activeText}
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] animate-pulse bg-accent"
        />
      </span>
      <span className="hidden text-muted/70 xl:inline">
        · {roles.filter((_, idx) => idx !== roleIndex).join(" · ")}
      </span>
    </div>
  );
}

function TechIcon({ name }: { name: string }) {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-border bg-bg text-[10px] font-mono font-bold text-accent">
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const [activeModeIndex, setActiveModeIndex] = useState(0);
  const [consolePaused, setConsolePaused] = useState(false);

  // Auto-cycle the Systems Console preview gently unless user interacts/hovers
  useEffect(() => {
    if (reducedMotion || consolePaused) return;
    const timer = window.setInterval(() => {
      setActiveModeIndex(
        (prev) => (prev + 1) % siteConfig.heroShowcaseModes.length
      );
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, consolePaused]);

  // Mouse parallax values for right-column floating glass cards
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.5 });
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    const unsubX = smoothX.on("change", (vx) =>
      setParallaxOffset((prev) => ({ ...prev, x: vx }))
    );
    const unsubY = smoothY.on("change", (vy) =>
      setParallaxOffset((prev) => ({ ...prev, y: vy }))
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [reducedMotion, smoothX, smoothY]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX * 26);
    mouseY.set(normY * 26);
  };

  const handleHeroPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const socialIcon = (label: string) => {
    if (label === "GitHub") return <Github className="h-4 w-4" aria-hidden="true" />;
    if (label === "LinkedIn")
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    return <Mail className="h-4 w-4" aria-hidden="true" />;
  };

  const marqueeItems = [
    ...siteConfig.heroTechMarquee,
    ...siteConfig.heroTechMarquee,
  ];

  const activeMode =
    siteConfig.heroShowcaseModes[activeModeIndex] ??
    siteConfig.heroShowcaseModes[0];

  return (
    <section
      id="top"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden"
    >
      {/* Background Layer 1: Animated Drifting Gradient Mesh Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-blob-drift absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[96px] will-change-transform" />
        <div className="animate-blob-drift-reverse absolute -right-24 top-1/4 h-[460px] w-[460px] rounded-full bg-indigo-500/12 blur-[110px] will-change-transform" />
        <div className="animate-blob-drift absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-amber-500/10 blur-[96px] will-change-transform" />
      </div>

      {/* Background Layer 2: Subtle Radial-Masked Dot Grid */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 -z-10 text-fg/15"
      />

      {/* Background Layer 3: Subtle Film Grain */}
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none absolute inset-0 -z-10 opacity-70"
      />

      {/* Main Two-Column Hero Content */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-4 pb-10 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:py-12">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7">
          {/* Open to Work Pill */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-xs font-medium tracking-wide text-fg">
              {siteConfig.statusText}
            </span>
          </motion.div>

          {/* Split-Text Line-by-Line Headline with Animated Gradient Words */}
          <h1 className="mt-6 font-display text-[clamp(2.85rem,6.5vw,5.75rem)] font-bold leading-[0.97] tracking-[-0.035em] text-fg">
            {siteConfig.heroHeadlineLines.map((line, lineIdx) => {
              const words = line.text.split(" ");
              return (
                <span key={line.text} className="block overflow-hidden pb-1">
                  <span className="inline-flex flex-wrap gap-x-[0.26em]">
                    {words.map((word, wordIdx) => {
                      const cleanWord = word.replace(/[^a-zA-Z]/g, "");
                      const isGradient =
                        line.accentWord !== "" && cleanWord === line.accentWord;

                      return (
                        <span
                          key={`${word}-${wordIdx}`}
                          className="inline-block overflow-hidden"
                        >
                          <motion.span
                            initial={
                              reducedMotion
                                ? { opacity: 1, y: 0 }
                                : { y: "110%", opacity: 0 }
                            }
                            animate={{ y: "0%", opacity: 1 }}
                            transition={{
                              duration: reducedMotion ? 0 : 0.65,
                              delay: reducedMotion
                                ? 0
                                : 0.18 + lineIdx * 0.12 + wordIdx * 0.05,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`inline-block will-change-transform ${
                              isGradient ? "animated-gradient-text" : ""
                            }`}
                          >
                            {word}
                          </motion.span>
                        </span>
                      );
                    })}
                  </span>
                </span>
              );
            })}
          </h1>

          {/* Rotating Typewriter Role Line */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="mt-5"
          >
            <TypewriterRoles roles={siteConfig.roles} />
          </motion.div>

          {/* 2-Line Supporting Paragraph */}
          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.56 }}
            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-muted"
          >
            {siteConfig.heroSubcopy}
          </motion.p>

          {/* CTAs: View Work (Filled Magnetic) + Download Resume (Outline + Animated Icon) */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.64 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#projects");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-fg shadow-lg shadow-accent/25 transition-transform hover:brightness-110"
            >
              <span>View Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={siteConfig.resumePath}
              target={siteConfig.resumePath.startsWith("http") ? "_blank" : undefined}
              rel={
                siteConfig.resumePath.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              download={
                siteConfig.resumePath.startsWith("http")
                  ? undefined
                  : siteConfig.resumeFileName
              }
              className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-surface-elevated/80 px-6 py-3.5 text-sm font-semibold text-fg backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Download
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>View / Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Social Row with Icon Hover Lift */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.72 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            {siteConfig.socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                whileHover={reducedMotion ? undefined : { y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                aria-label={`${link.label}: ${link.handle}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 text-xs font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
              >
                {socialIcon(link.label)}
                <span>{link.label}</span>
              </motion.a>
            ))}
          </motion.div>

          {/* Stats Strip with Animated Counters */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.82 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6"
          >
            {siteConfig.heroStats.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-fg">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {stat.label}
                  </span>
                </div>
                {idx < siteConfig.heroStats.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-4 w-px bg-border sm:inline-block"
                  />
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Interactive AI Systems Console + Rotating Gradient Halo + Floating Parallax Cards */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setConsolePaused(true)}
          onMouseLeave={() => setConsolePaused(false)}
          className="relative mx-auto flex w-full max-w-[470px] items-center justify-center py-8 lg:col-span-5 lg:py-0"
        >
          {/* Ambient Glow Behind Console */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-accent/20 blur-3xl"
          />

          {/* Rotating Conic Gradient Frame */}
          <div className="relative w-full overflow-hidden rounded-[2rem] p-[2px]">
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute -inset-[55%] bg-[conic-gradient(from_0deg,var(--accent),#fbbf24,#6366f1,transparent_65%,var(--accent))] will-change-transform"
            />

            {/* Interactive Systems Console Surface */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[1.9rem] bg-surface/95 p-5 sm:p-6 backdrop-blur-xl">
              {/* Console Top Chrome */}
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg">
                    SYSTEMS.ENGINE
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  PROD OK
                </span>
              </div>

              {/* Switchable System Tabs */}
              <div
                role="tablist"
                aria-label="Inspect shipped AI system architectures"
                className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-bg/80 p-1"
              >
                {siteConfig.heroShowcaseModes.map((mode, idx) => {
                  const active = idx === activeModeIndex;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveModeIndex(idx)}
                      className={`rounded-lg px-2 py-1.5 font-mono text-[10px] sm:text-[11px] transition-colors ${
                        active
                          ? "bg-accent text-accent-fg font-semibold shadow-sm"
                          : "text-muted hover:text-fg"
                      }`}
                    >
                      {mode.tab}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic System Telemetry Panel */}
              <div className="mt-4 min-h-[215px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode.id}
                    initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-xl sm:text-2xl font-bold text-fg">
                          {activeMode.project}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-accent">
                          {activeMode.endpoint}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[10px] font-semibold text-fg">
                        {activeMode.latency}
                      </span>
                    </div>

                    {/* Pipeline Flow Nodes */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeMode.pipeline.map((node, nodeIdx) => (
                        <React.Fragment key={node}>
                          <span className="rounded-lg border border-border bg-bg/90 px-2.5 py-1 font-mono text-[10px] text-fg">
                            {node}
                          </span>
                          {nodeIdx < activeMode.pipeline.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="font-mono text-[10px] text-accent"
                            >
                              →
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-muted">
                      {activeMode.summary}
                    </p>

                    {/* Subtle Animated Telemetry Waveform SVG */}
                    <div className="rounded-xl border border-border bg-bg/75 p-3">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
                        <span className="inline-flex items-center gap-1.5 text-muted">
                          <Activity className="h-3 w-3 text-accent" aria-hidden="true" />
                          <span>{activeMode.metricLabel}</span>
                        </span>
                        <span className="font-semibold text-fg">
                          {activeMode.metricValue}
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 320 34"
                        className="h-7 w-full text-accent"
                        fill="none"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M2 24 L42 20 L74 26 L112 10 L148 22 L188 14 L224 18 L266 6 L318 14"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: reducedMotion ? 1 : 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeOut" }}
                        />
                      </svg>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Console Footer Spacer for Currently Building Card */}
              <div className="h-6" aria-hidden="true" />
            </div>
          </div>

          {/* Floating Glass Cards (4 on sm+, simplified to 2 on mobile) */}
          {siteConfig.heroFloatingChips.map((chip, idx) => {
            const factor = (idx % 2 === 0 ? 1 : -1) * (0.55 + idx * 0.15);
            const tx = reducedMotion ? 0 : parallaxOffset.x * factor;
            const ty = reducedMotion ? 0 : parallaxOffset.y * factor;

            return (
              <motion.div
                key={chip.title}
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(
                          1
                        )}px, 0)`,
                      }
                }
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        y: [0, -7, 0],
                      }
                }
                transition={{
                  duration: 3.8 + idx * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: chip.delay,
                }}
                className={`absolute z-20 will-change-transform ${chip.position} ${
                  chip.mobileVisible ? "flex" : "hidden sm:flex"
                } items-center gap-2.5 rounded-2xl border border-border bg-bg/85 px-3.5 py-2.5 shadow-xl backdrop-blur-md`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  {idx % 2 === 0 ? (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <p className="font-mono text-[11px] font-semibold text-fg whitespace-nowrap">
                    {chip.title}
                  </p>
                  <p className="text-[10px] text-muted whitespace-nowrap">
                    {chip.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Currently Building Mini Card */}
          <a
            href={siteConfig.currentlyBuilding.href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(siteConfig.currentlyBuilding.href);
            }}
            className="absolute -bottom-3 left-1/2 z-20 flex w-[88%] max-w-[300px] -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-border bg-bg/95 px-4 py-3 shadow-2xl backdrop-blur-md transition-colors hover:border-accent"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  {siteConfig.currentlyBuilding.label}
                </span>
              </div>
              <p className="mt-0.5 truncate font-display text-sm font-bold text-fg">
                {siteConfig.currentlyBuilding.project}
              </p>
              <p className="truncate text-[11px] text-muted">
                {siteConfig.currentlyBuilding.detail}
              </p>
            </div>
            <ArrowDownRight
              className="h-4 w-4 shrink-0 text-muted"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>

      {/* Bottom Scroll-Down Mouse Indicator + Tech Logo Marquee Strip */}
      <div className="w-full">
        <div className="mb-4 flex justify-center">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#about");
            }}
            aria-label="Scroll down to About section"
            className="group inline-flex flex-col items-center gap-2 text-muted transition-colors hover:text-fg"
          >
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-border p-1.5">
              <motion.span
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, 8, 0], opacity: [1, 0.3, 1] }
                }
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-0.5 rounded-full bg-accent"
              />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
              Scroll
            </span>
          </a>
        </div>

        {/* Scrolling Tech-Logo Marquee Strip at Very Bottom of Hero */}
        <div className="marquee-track overflow-hidden border-y border-border bg-surface/40 py-3">
          <div className="animate-marquee flex w-max items-center gap-8 pr-8 will-change-transform">
            {marqueeItems.map((tech, idx) => (
              <div
                key={`${tech}-${idx}`}
                className="flex items-center gap-2.5 text-muted transition-colors hover:text-fg"
              >
                <TechIcon name={tech} />
                <span className="font-mono text-xs font-medium whitespace-nowrap">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
