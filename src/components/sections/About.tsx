"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Compass,
  Cpu,
  Film,
  GraduationCap,
  Layers,
  MapPin,
  Rocket,
  Sparkles,
  Tv,
  Zap,
} from "lucide-react";
import { aboutData, siteConfig } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitText } from "@/components/ui/SplitText";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const storyCardRef = useRef<HTMLElement | null>(null);
  const [storySpot, setStorySpot] = useState({ x: 50, y: 50, active: false });

  const handleStoryMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !storyCardRef.current) return;
    const rect = storyCardRef.current.getBoundingClientRect();
    setStorySpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Stagger bento cards in from below with slight scale + blur-to-sharp transition
      gsap.fromTo(
        ".about-bento-card",
        {
          opacity: 0,
          y: 28,
          scale: 0.96,
          filter: "blur(6px)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "filter",
          scrollTrigger: {
            trigger: ".about-bento-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const strengthIcons = [
    <Rocket key="rocket" className="h-4 w-4 text-accent" aria-hidden="true" />,
    <Cpu key="cpu" className="h-4 w-4 text-accent" aria-hidden="true" />,
    <Compass key="compass" className="h-4 w-4 text-accent" aria-hidden="true" />,
  ];

  const chapterIcons = [
    <Code2 key="code" className="h-4 w-4 text-accent" aria-hidden="true" />,
    <Zap key="zap" className="h-4 w-4 text-accent" aria-hidden="true" />,
    <Film key="film" className="h-4 w-4 text-accent" aria-hidden="true" />,
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="mx-auto max-w-7xl border-t border-border px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Section Heading with Small Number Label + Masked Line Reveal */}
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
            {aboutData.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-fg"
          >
            <SplitText text={aboutData.headline} />
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-muted">
          From computer science fundamentals to production ML backends and
          creative AI pipelines.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="about-bento-grid grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
        {/* 1. Catchy Editorial Story Card (wide) */}
        <article
          ref={storyCardRef}
          onPointerMove={handleStoryMove}
          onPointerLeave={() =>
            setStorySpot((prev) => ({ ...prev, active: false }))
          }
          className="about-bento-card relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface/75 p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/50 md:col-span-6 lg:col-span-7"
        >
          {/* Subtle Ambient Glow + Cursor Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(360px circle at ${storySpot.x}% ${storySpot.y}%, rgba(255, 92, 40, 0.13), transparent 70%)`,
              opacity: storySpot.active && !reducedMotion ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />

          <div className="relative z-10">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                The Journey
              </span>
              <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-accent">
                {aboutData.storyBadge}
              </span>
            </div>

            {/* Big Catchy Editorial Hook */}
            <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-fg">
              {aboutData.storyLeadStart}
              <span className="relative inline-block">
                <span className="animated-gradient-text">
                  {aboutData.storyLeadAccent}
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.75,
                    delay: reducedMotion ? 0 : 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute -bottom-1 left-0 right-0 h-[2px] origin-left bg-accent"
                />
              </span>
            </h3>

            {/* 3 Punchy Visual Chapter Beats */}
            <div className="mt-6 space-y-3">
              {aboutData.storyChapters.map((chapter, idx) => (
                <div
                  key={chapter.step}
                  className="group/chap flex items-start gap-3.5 rounded-2xl border border-border bg-bg/70 p-3.5 sm:p-4 transition-colors hover:border-accent/45"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent transition-colors group-hover/chap:border-accent/50 group-hover/chap:bg-accent/15">
                    {chapterIcons[idx]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-accent">
                        {chapter.step}
                      </span>
                      <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                        {chapter.tag}
                      </span>
                      <p className="text-sm font-semibold text-fg">
                        {chapter.title}
                      </p>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted">
                      {chapter.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Proof Chips + Certifications */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex flex-wrap gap-2">
              {aboutData.storyHighlights.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold text-accent"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {aboutData.certifications.map((cert) => (
                <span
                  key={cert.title}
                  className="rounded-full border border-border bg-bg/80 px-3 py-1 font-mono text-[11px] text-fg"
                >
                  {cert.title} · <span className="text-muted">{cert.issuer}</span>
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* 2. Photo Card with Tilt Hover Effect */}
        <div className="about-bento-card md:col-span-6 lg:col-span-5">
          <TiltCard maxTilt={5} className="h-full">
            <div className="group relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-border bg-surface">
              <Image
                src={siteConfig.aboutImage}
                alt={siteConfig.aboutImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Builder &amp; Creator
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-white">
                    {siteConfig.name}
                  </p>
                </div>
                <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                  Punjab → Global
                </span>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* 3. Education Card with Animated Progress Bars */}
        <article className="about-bento-card rounded-3xl border border-border bg-surface/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40 md:col-span-3 lg:col-span-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Education</span>
          </div>

          <div className="mt-5 space-y-5">
            {aboutData.education.map((edu, idx) => (
              <div key={edu.degree}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-fg">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {edu.institution} · {edu.period}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-accent">
                    {edu.status}
                  </span>
                </div>

                <p className="mt-1.5 font-mono text-[11px] text-fg/80">
                  {edu.detail}
                </p>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-bg">
                  <motion.div
                    initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.9,
                      delay: reducedMotion ? 0 : 0.15 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ width: `${edu.progress}%` }}
                    className="h-full origin-left rounded-full bg-accent"
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 4. Experience Snapshot Card with Mini Timeline */}
        <article className="about-bento-card rounded-3xl border border-border bg-surface/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40 md:col-span-3 lg:col-span-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Experience Snapshot
            </span>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#experience");
              }}
              className="link-underline font-mono text-[11px] text-muted hover:text-fg"
            >
              Full timeline
            </a>
          </div>

          <div className="relative mt-5 space-y-5 pl-5">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-1.5 top-2 w-px bg-border"
            />
            {aboutData.experienceSnapshot.map((item) => (
              <div key={item.org} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.18rem] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-bg"
                />
                <p className="text-sm font-semibold text-fg">{item.role}</p>
                <p className="text-xs font-medium text-accent">{item.org}</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  {item.period}
                </p>
                <p className="mt-1.5 text-xs text-fg/80">{item.note}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 5. Tech Stack Card with Staggered Icon Chips */}
        <article className="about-bento-card rounded-3xl border border-border bg-surface/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40 md:col-span-6 lg:col-span-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>Core Stack</span>
          </div>
          <p className="mt-2 text-xs text-muted">
            Daily tools across ML pipelines, APIs &amp; modern frontends.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {aboutData.bentoTechChips.map((chip, idx) => (
              <motion.span
                key={chip}
                initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.35,
                  delay: reducedMotion ? 0 : idx * 0.04,
                }}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/85 px-3 py-1.5 font-mono text-[11px] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                <span>{chip}</span>
              </motion.span>
            ))}
          </div>
        </article>

        {/* 6. Location Card with Stylized Dot-Map & Animated Pin */}
        <article className="about-bento-card relative overflow-hidden rounded-3xl border border-border bg-surface/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40 md:col-span-3 lg:col-span-4">
          {/* Stylized Dot Map Backdrop */}
          <div
            aria-hidden="true"
            className="bg-dot-grid pointer-events-none absolute inset-0 text-fg/20"
          />

          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Base &amp; Mobility
              </span>
              <span className="rounded-full border border-border bg-bg/80 px-2.5 py-0.5 font-mono text-[10px] text-muted">
                {aboutData.locationCard.timezone}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/40 bg-accent/15 text-accent">
                <span className="absolute inline-flex h-7 w-7 animate-ping rounded-full bg-accent/35" />
                <MapPin className="relative h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-fg">
                  {aboutData.locationCard.city}
                </p>
                <p className="text-xs text-muted">
                  {aboutData.locationCard.availability}
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* 7. "What I'm Good At" Card (3 Strengths with Icons) */}
        <article className="about-bento-card rounded-3xl border border-border bg-surface/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40 md:col-span-3 lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            What I&apos;m good at
          </p>

          <ul className="mt-4 space-y-3.5">
            {aboutData.strengths.map((item, idx) => (
              <li key={item.id} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-bg">
                  {strengthIcons[idx]}
                </span>
                <div>
                  <p className="text-sm font-semibold text-fg">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </article>

        {/* 8. "Beyond Code" Card with Hover Reveal */}
        <article
          tabIndex={0}
          className="about-bento-card group relative overflow-hidden rounded-3xl border border-border bg-surface/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40 md:col-span-6 lg:col-span-4"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
              <Tv className="h-4 w-4" aria-hidden="true" />
              <span>{aboutData.beyondCode.eyebrow}</span>
            </span>
            <Sparkles
              className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
              aria-hidden="true"
            />
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-fg">
            {aboutData.beyondCode.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
            {aboutData.beyondCode.summary}
          </p>

          {/* Smooth Hover / Focus Reveal Drawer */}
          <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/10 p-3.5 text-xs leading-relaxed text-fg transition-all duration-300 opacity-85 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
            {aboutData.beyondCode.hoverReveal}
          </div>
        </article>
      </div>

      {/* "Let's Talk" Mini CTA */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-surface/50 px-6 py-5 sm:px-8">
        <div>
          <p className="font-display text-lg sm:text-xl font-bold text-fg">
            Looking for someone who can own AI + full-stack delivery?
          </p>
          <p className="text-xs sm:text-sm text-muted">
            Available for AI Engineer, Full-Stack &amp; Frontend (React/Next.js) roles.
          </p>
        </div>

        <MagneticButton
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#contact");
          }}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-accent-fg transition-transform hover:brightness-110"
        >
          <span>Let&apos;s talk</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </div>
    </section>
  );
}
