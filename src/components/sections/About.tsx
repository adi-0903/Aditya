"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  GraduationCap,
  MapPin,
  X,
  Zap,
} from "lucide-react";
import { aboutData, siteConfig } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { TiltCard } from "@/components/ui/TiltCard";

gsap.registerPlugin(ScrollTrigger);

function BullseyeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="13" cy="15" r="9.5" stroke="currentColor" strokeWidth="2.1" />
      <circle cx="13" cy="15" r="5" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="13" cy="15" r="1.7" fill="currentColor" />
      <path
        d="M15.5 12.5L23.5 4.5M20 4.5H23.5V8"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ABOUT_METRICS = [
  {
    value: "98.2%",
    label: "CV Accuracy",
    Icon: BullseyeIcon,
  },
  {
    value: "12ms",
    label: "Inference Latency",
    Icon: Zap,
  },
  {
    value: "21",
    label: "MentIQ Services",
    Icon: Box,
  },
];

function TechBrandIcon({ id }: { id: string }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C8.9 2 9.1 3.3 9.1 3.3v1.4h3v.5H7.8S5.5 5 5.5 8.1c0 3.1 2 3 2 3h1.2V9.6s-.1-2 2-2h3.4s1.9 0 1.9-1.8V3.7S16.3 2 11.9 2zm-1.6 1.1c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c3 0 2.8-1.3 2.8-1.3v-1.4h-3v-.5h4.3s2.3.2 2.3-2.9c0-3.1-2-3-2-3h-1.2v1.5s.1 2-2 2H9.9s-1.9 0-1.9 1.8v2.1S7.7 22 12.1 22zm1.6-1.1c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
          />
        </svg>
      );
    case "django":
      return (
        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#092e20] text-[10px] font-black tracking-tight text-white">
          dj
        </span>
      );
    case "react":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="#61DAFB"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="1.9" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case "typescript":
      return (
        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#3178C6] font-sans text-[10px] font-extrabold tracking-tight text-white">
          TS
        </span>
      );
    case "tensorflow":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            fill="#FF6F00"
            d="M12.5 2.5L21 7.4v3.4l-5.2-3v2.5l2.6 1.5v3.2l-2.6-1.5v6.4l-3.3 1.9V2.5z"
          />
          <path
            fill="#FF8F00"
            d="M11.5 2.5L3 7.4v3.4l5.2-3v11.8l3.3 1.9V2.5z"
          />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            fill="#336791"
            d="M16.8 4.2c-1.5-.7-3.4-.5-4.8.4-1.4-.9-3.3-1.1-4.8-.4C5 5.2 4 7.7 4.4 10.6c.4 2.7 1.8 5.4 3.5 6.3.7.4 1.3.2 1.7-.3v2.3c0 1.3 1 2.1 2.2 2.1 1.1 0 1.9-.7 2.1-1.8l.4-2.5c1.8-.3 3.8-2.9 4.4-6.2.6-2.9-.3-5.3-1.9-6.3z"
          />
          <circle cx="9.6" cy="9.4" r="0.9" fill="#ffffff" />
          <circle cx="14.4" cy="9.4" r="0.9" fill="#ffffff" />
          <path
            d="M12 10.8v4.8c0 .8-.5 1.4-1.2 1.4"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path fill="#DC382D" d="M12 3L3 7.2 12 11.4 21 7.2 12 3z" />
          <path
            fill="#B91C1C"
            d="M3 11.4L12 15.6 21 11.4 18.6 10.2 12 13.3 5.4 10.2 3 11.4z"
          />
          <path
            fill="#991B1B"
            d="M3 15.4L12 19.6 21 15.4 18.6 14.2 12 17.3 5.4 14.2 3 15.4z"
          />
        </svg>
      );
    case "opencv":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            d="M12 4a3.6 3.6 0 1 0 2.6 6.1l-1.5-1.5a1.5 1.5 0 1 1-1.1-2.5 1.5 1.5 0 0 1 1.1.4L14.6 5A3.6 3.6 0 0 0 12 4z"
            fill="#FF2E2E"
          />
          <path
            d="M6.6 12.6a3.6 3.6 0 1 0 3.4 5.9l-.9-1.9a1.5 1.5 0 1 1-1.4-2.6l.9-.5A3.6 3.6 0 0 0 6.6 12.6z"
            fill="#22C55E"
          />
          <path
            d="M17.4 12.6a3.6 3.6 0 1 0-3.4 5.9l.9-1.9a1.5 1.5 0 1 1 1.4-2.6l-.9-.5a3.6 3.6 0 0 0 2-0.9z"
            fill="#3B82F6"
          />
        </svg>
      );
    default:
      return null;
  }
}

const CORE_TECH_ITEMS = [
  { id: "python", name: "Python" },
  { id: "django", name: "Django" },
  { id: "react", name: "React" },
  { id: "typescript", name: "TypeScript" },
  { id: "tensorflow", name: "TensorFlow" },
  { id: "postgresql", name: "PostgreSQL" },
  { id: "redis", name: "Redis" },
  { id: "opencv", name: "OpenCV" },
];

const EXPERIENCE_BARS = [22, 34, 46, 58, 72, 86, 100];

export function About() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [journeyOpen, setJourneyOpen] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-bento-card",
        {
          opacity: 0,
          y: 26,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-bento-grid",
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#060608] py-20 text-white sm:py-24"
    >
      {/* User-Provided Futuristic Amber Planetary Horizon Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/Futuristic Amber Planetary Horizon.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
        {/* Soft edge fades & left-side readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/75 via-[#060608]/25 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060608] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060608] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* TOP ROW: Headline + Metrics (Left) & Stylized Dark Portrait Frame (Right) */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
                01 / About · Available for Opportunities
              </span>
            </div>

            <h2
              id="about-heading"
              className="mt-6 font-sans text-3xl leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.15rem]"
            >
              <span className="block">
                <span className="font-semibold text-white">I don&apos;t</span>{" "}
                <span className="font-normal text-white/90">
                  just train models —
                </span>
              </span>
              <span className="mt-0.5 block bg-gradient-to-r from-[#ff9e2c] via-[#ff7b1c] to-[#ff6600] bg-clip-text font-medium text-transparent drop-shadow-[0_0_26px_rgba(255,115,0,0.45)]">
                I ship the whole product.
              </span>
            </h2>

            {/* Curved Horizon Underline Arc */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 18"
              fill="none"
              className="mt-2 h-3.5 w-full max-w-[540px]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="aboutArcGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ff7a1a" stopOpacity="0.25" />
                  <stop offset="35%" stopColor="#ff8c24" stopOpacity="0.9" />
                  <stop offset="85%" stopColor="#ff7a1a" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#ff6b00" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 14 Q 260 1 596 12"
                stroke="url(#aboutArcGrad)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-3.5 max-w-xl font-sans text-sm leading-relaxed text-white/75 sm:text-[15px]">
              AI/ML Engineer, Full Stack Developer and Gen AI Artist,
              <br className="hidden sm:inline" /> building intelligent systems and
              creating visual experiences.
            </p>

            {/* 3 Metric Cards */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {ABOUT_METRICS.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border border-[#ff7a1a]/30 bg-[#090604]/85 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-[#ff7a1a]/60"
                >
                  <Icon
                    className="h-7 w-7 shrink-0 text-[#ff7300] drop-shadow-[0_0_8px_rgba(255,115,0,0.4)]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-sans text-2xl font-semibold leading-tight tracking-tight text-white">
                      {value}
                    </p>
                    <p className="mt-0.5 font-sans text-xs text-white/75">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Dark-Lit Framed Portrait + Side Motto + Handwritten Signature */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[460px] sm:pr-20">
              {/* BUILD / INNOVATE / CREATE outside right edge of frame (visible on dark backdrop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-[34%] z-20 hidden text-left font-sans text-[11px] font-medium uppercase leading-[1.85] tracking-[0.22em] text-white/85 sm:block"
              >
                <p>BUILD</p>
                <p>INNOVATE</p>
                <p>CREATE</p>
              </div>

              <TiltCard maxTilt={5}>
                <div className="relative overflow-hidden rounded-3xl border border-[#ff7a1a]/45 bg-[#090604] p-1.5 shadow-[0_28px_75px_rgba(0,0,0,0.85)]">
                  {/* Orbital Ring SVG behind portrait */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 400"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  >
                    <ellipse
                      cx="200"
                      cy="210"
                      rx="180"
                      ry="110"
                      transform="rotate(-18 200 210)"
                      stroke="#ff8c24"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="200"
                      cy="210"
                      rx="155"
                      ry="145"
                      transform="rotate(24 200 210)"
                      stroke="#ffffff"
                      strokeOpacity="0.12"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Framed Portrait Container */}
                  <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#0e0b09]">
                    <Image
                      src={siteConfig.aboutImage}
                      alt={siteConfig.aboutImageAlt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 380px"
                      className="object-cover object-top grayscale contrast-125 brightness-[0.88]"
                    />
                    {/* Warm Amber + Dark Edge Vignette so text & edges integrate cleanly */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_26%,rgba(8,6,4,0.82)_80%,#060608_100%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060608]/95 via-[#060608]/55 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#ff6a00]/22 via-transparent to-[#ff942e]/15 mix-blend-screen"
                    />

                    {/* Glowing Orbiting Sphere */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-14 left-5 h-5 w-5 rounded-full bg-gradient-to-br from-[#ffb347] via-[#b45309] to-[#1a0f08] shadow-[0_0_18px_rgba(255,140,36,0.7)]"
                    />

                    {/* Mobile fallback badge for BUILD / INNOVATE / CREATE */}
                    <div className="absolute right-3 top-3 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1.5 text-right font-sans text-[9px] font-medium uppercase leading-relaxed tracking-[0.2em] text-white/90 backdrop-blur-sm sm:hidden">
                      <p>BUILD</p>
                      <p>INNOVATE</p>
                      <p>CREATE</p>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Authentic Handwritten Autograph Signature SVG Overlapping Bottom-Right Corner */}
              <svg
                aria-label={siteConfig.name}
                viewBox="0 0 260 88"
                fill="none"
                className="pointer-events-none absolute -bottom-2 right-1 z-30 h-16 w-48 -rotate-[12deg] select-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:bottom-1 sm:right-0 sm:h-20 sm:w-56"
              >
                {/* "Aditya" — tall sweeping A with wide crossbar slash + rapid tight cursive strokes */}
                <path
                  d="M14 78 C22 50, 32 18, 39 10 C42 26, 36 56, 36 74 M8 56 C24 51, 48 45, 68 42 M40 58 C44 50, 50 48, 52 55 C53 60, 48 63, 47 57 C51 55, 57 40, 61 28 C60 44, 58 55, 62 58 C65 59, 68 52, 70 49 C71 54, 73 57, 77 54 C80 51, 83 47, 85 52 C86 58, 81 74, 74 79 C70 81, 74 66, 86 54 C91 49, 96 47, 98 52 C99 56, 94 59, 93 54 C96 54, 102 52, 108 49"
                  stroke="#f4f3ef"
                  strokeOpacity="0.92"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Crossbar for t + dot over i */}
                <path
                  d="M54 39 C64 36, 78 34, 92 32"
                  stroke="#f4f3ef"
                  strokeOpacity="0.88"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <circle cx="66" cy="30" r="1.3" fill="#f4f3ef" fillOpacity="0.9" />

                {/* "Singhal" — expressive looped S flowing into tight illegible cursive loops & tall ending l */}
                <path
                  d="M144 19 C132 14, 118 24, 124 34 C130 43, 146 43, 144 54 C142 64, 123 68, 116 61 C124 58, 138 54, 146 50 C149 48, 151 54, 154 53 C157 52, 160 46, 164 51 C167 54, 171 48, 175 49 C178 50, 179 58, 174 66 C170 72, 166 68, 173 57 C180 46, 187 24, 191 18 C189 34, 185 48, 186 53 C188 56, 193 48, 197 48 C200 48, 201 53, 205 52 C209 51, 213 45, 216 49 C218 52, 223 48, 229 36 C235 24, 241 12, 243 10 C240 26, 232 45, 235 50 C237 53, 244 47, 250 41"
                  stroke="#f4f3ef"
                  strokeOpacity="0.92"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* 2x2 SYMMETRICAL BENTO GRID: Tech Stack | Experience / Creative Lab | About Me */}
        <div className="about-bento-grid mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Card 1: Tech Stack Grid (compact half-width, zero dead space) */}
          <article className="about-bento-card relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-3xl border border-[#ff7a1a]/25 bg-[#090604]/90 p-6 transition-colors hover:border-[#ff7a1a]/55">
            {/* Warm Top-Left & Right Amber Glows (radial gradients, zero blur filter) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.22)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,115,0,0.24)_0%,transparent_70%)]"
            />

            {/* Flowing Metallic Bronze-Amber Silk Ribbon Swirl on Right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 320"
              fill="none"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto opacity-85"
            >
              <defs>
                <linearGradient id="ribbonAmber1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffb347" stopOpacity="0.65" />
                  <stop offset="45%" stopColor="#ff6b00" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#140c06" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="ribbonAmber2" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffd07b" stopOpacity="0.55" />
                  <stop offset="55%" stopColor="#d95800" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#090604" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M360 -10 C280 55, 250 135, 315 190 C375 240, 320 300, 210 335"
                stroke="url(#ribbonAmber1)"
                strokeWidth="36"
                strokeLinecap="round"
              />
              <path
                d="M405 15 C315 70, 290 150, 345 205 C395 255, 330 305, 245 335"
                stroke="url(#ribbonAmber2)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M330 -15 C245 65, 225 145, 290 215 C345 270, 270 310, 175 335"
                stroke="#ff942e"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              <circle cx="355" cy="145" r="44" fill="url(#ribbonAmber1)" opacity="0.22" />
            </svg>

            <div className="relative z-10 pr-2 sm:pr-8">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a1a]">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#ff7a1a]/80 shadow-[0_0_10px_rgba(255,122,26,0.55)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a1a]" />
                </span>
                <span>Tech Stack</span>
              </span>
              <p className="mt-2 text-sm font-medium text-white/85">
                Core Technologies I Work With
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {CORE_TECH_ITEMS.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0d0a08]/90 px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#ff7a1a]/55"
                  >
                    <TechBrandIcon id={tech.id} />
                    <span className="truncate text-xs font-medium text-white/90">
                      {tech.name}
                    </span>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => scrollTo("#skills")}
                  className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0d0a08]/90 px-3.5 py-2 text-xs font-medium text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#ff7a1a]/65 hover:text-[#ff942e]"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-base leading-none text-white/85">
                    +
                  </span>
                  <span className="truncate">&amp; More...</span>
                </button>
              </div>
            </div>
          </article>

          {/* Card 2: Experience */}
          <article className="about-bento-card relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-3xl border border-[#ff7a1a]/25 bg-[#090604]/90 p-6 transition-colors hover:border-[#ff7a1a]/55">
            {/* Subtle Bottom-Left Warm Amber Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.24)_0%,transparent_70%)]"
            />

            {/* Right-Side 7 Rounded-Top Rising Amber Gradient Bars */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 right-6 flex h-28 items-end gap-2"
            >
              {EXPERIENCE_BARS.map((height, idx) => (
                <span
                  key={idx}
                  style={{ height: `${height}%` }}
                  className="w-2 rounded-t-full bg-gradient-to-b from-[#ff9e2c] via-[#ff6b00]/75 to-transparent"
                />
              ))}
            </div>

            <div className="relative z-10 max-w-[68%]">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a1a]">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#ff7a1a]/80 shadow-[0_0_10px_rgba(255,122,26,0.55)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a1a]" />
                </span>
                <span>Experience</span>
              </span>

              <p className="mt-3.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-[2.1rem]">
                1.5+ Years
              </p>
              <p className="mt-1.5 text-xs text-white/75">
                Building Production Solutions
              </p>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap gap-2">
              {["Full Stack", "AI/ML", "Gen AI"].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/20 bg-black/45 px-4 py-1.5 text-xs font-medium text-white/90"
                >
                  {pill}
                </span>
              ))}
            </div>
          </article>

          {/* Card 2: Creative Lab */}
          <article className="about-bento-card group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-3xl border border-[#ff7a1a]/25 bg-[#090604]/90 p-6 transition-colors hover:border-[#ff7a1a]/55">
            {/* Subtle Top-Left Warm Amber Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.22)_0%,transparent_70%)]"
            />

            {/* Right-Side 3-Frame Cinematic AI Art Strip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[62%] overflow-hidden"
            >
              <Image
                src="/images/creative-lab-preview.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 60vw, 280px"
                className="object-cover object-right opacity-95 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090604] via-[#090604]/60 via-30% to-transparent" />
              <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#090604]/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#090604]/80 to-transparent" />
            </div>

            <div className="relative z-10 max-w-[66%] sm:max-w-[62%]">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a1a]">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#ff7a1a]/80 shadow-[0_0_10px_rgba(255,122,26,0.55)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a1a]" />
                </span>
                <span>Creative Lab</span>
              </span>

              <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-[1.2rem]">
                Gen AI Artist at Teevra Studios
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                Creating cinematic AI content for leading brands.
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <button
                type="button"
                onClick={() => scrollTo("#ai-studio")}
                className="inline-flex items-center gap-2 rounded-full border border-[#ff7a1a]/75 bg-black/55 px-5 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(255,107,0,0.16)] backdrop-blur-md transition hover:border-[#ff942e] hover:bg-[#ff7a1a]/15"
              >
                <span>Explore Creative Work</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 3: About Me */}
          <article className="about-bento-card group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-3xl border border-[#ff7a1a]/25 bg-[#090604]/90 p-6 transition-colors hover:border-[#ff7a1a]/55">
            {/* Subtle Warm Amber Corner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.24)_0%,transparent_70%)]"
            />

            {/* Right-Side Glowing Neon-Orange Wireframe Compass Star */}
            <svg
              aria-hidden="true"
              viewBox="0 0 140 140"
              fill="none"
              className="pointer-events-none absolute right-4 top-1/2 h-28 w-28 -translate-y-1/2 drop-shadow-[0_0_12px_rgba(255,115,0,0.75)] transition-transform duration-500 group-hover:rotate-12"
            >
              {/* Outer 4-point primary star */}
              <path
                d="M70 12 L82 58 L128 70 L82 82 L70 128 L58 82 L12 70 L58 58 Z"
                stroke="#ff8326"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Secondary rotated wireframe diamond */}
              <path
                d="M70 30 L96 44 L110 70 L96 96 L70 110 L44 96 L30 70 L44 44 Z"
                stroke="#ff7a1a"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              {/* Internal faceted cross & diagonal ribs */}
              <path
                d="M70 12 V128 M12 70 H128 M36 36 L104 104 M104 36 L36 104"
                stroke="#ff9e2c"
                strokeOpacity="0.85"
                strokeWidth="1.15"
              />
              <path
                d="M58 58 L70 36 L82 58 L104 70 L82 82 L70 104 L58 82 L36 70 Z"
                stroke="#ffaa3b"
                strokeOpacity="0.7"
                strokeWidth="1"
              />
              <circle
                cx="70"
                cy="70"
                r="2.8"
                fill="#ffaa3b"
              />
            </svg>

            <div className="relative z-10 max-w-[68%]">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a1a]">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#ff7a1a]/80 shadow-[0_0_10px_rgba(255,122,26,0.55)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a1a]" />
                </span>
                <span>About Me</span>
              </span>

              <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-[1.2rem]">
                Engineer. Creator. Dreamer.
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                I turn complex ideas into scalable products and compelling visual
                stories.
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <button
                type="button"
                onClick={() => setJourneyOpen((prev) => !prev)}
                aria-expanded={journeyOpen}
                className="inline-flex items-center gap-2 rounded-full border border-[#ff7a1a]/75 bg-black/55 px-5 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(255,107,0,0.16)] backdrop-blur-md transition hover:border-[#ff942e] hover:bg-[#ff7a1a]/15"
              >
                <span>{journeyOpen ? "Hide Details" : "Know More"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>

        {/* Expandable Education, Journey & Location Strip (triggered by "Know More") */}
        <AnimatePresence>
          {journeyOpen && (
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 grid gap-5 rounded-3xl border border-white/12 bg-[#0b0a09]/95 p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff942e]">
                      The Journey · {aboutData.storyBadge}
                    </span>
                    <button
                      type="button"
                      onClick={() => setJourneyOpen(false)}
                      aria-label="Close details"
                      className="rounded-full border border-white/15 p-1.5 text-white/60 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {aboutData.storyChapters.map((ch) => (
                      <div
                        key={ch.step}
                        className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-[#ff8c24]">
                            {ch.step}
                          </span>
                          <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/60">
                            {ch.tag}
                          </span>
                          <p className="text-sm font-semibold text-white">
                            {ch.title}
                          </p>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-white/60">
                          {ch.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff942e]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>Education</span>
                    </p>
                    <div className="mt-3 space-y-3">
                      {aboutData.education.map((edu) => (
                        <div key={edu.degree}>
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-semibold text-white">
                              {edu.degree}
                            </p>
                            <span className="shrink-0 font-mono text-[10px] text-[#ff8c24]">
                              {edu.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-white/55">
                            {edu.institution} · {edu.period}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-white/75">
                            {edu.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ff7a1a]/30 bg-[#ff7a1a]/10 text-[#ff8c24]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {aboutData.locationCard.city}
                      </p>
                      <p className="text-[11px] text-white/60">
                        {aboutData.locationCard.availability} ·{" "}
                        {aboutData.locationCard.timezone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
