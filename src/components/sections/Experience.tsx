"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, ChevronRight, MapPin, X } from "lucide-react";
import { experiences, type ExperienceItem } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ExperienceTileIcon({ id }: { id: string }) {
  if (id === "netpy-technologies") {
    return (
      <span className="font-sans text-[1.6rem] font-semibold tracking-tight text-white/90 sm:text-[1.95rem]">
        A<span className="text-white/85">i</span>
      </span>
    );
  }

  if (id === "teevra-studios") {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-8 w-8 text-[#ff7a1a] drop-shadow-[0_0_10px_rgba(255,122,26,0.5)] sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <path
          d="M11 8.2C11 6.95 12.35 6.18 13.43 6.81L28.9 15.86C29.96 16.48 29.96 18.02 28.9 18.64L13.43 27.69C12.35 28.32 11 27.55 11 26.3V8.2Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "lpu-mba") {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-8 w-8 text-[#ff7a1a] drop-shadow-[0_0_10px_rgba(255,122,26,0.45)] sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <rect x="6" y="21" width="4.4" height="9" rx="1.2" fill="currentColor" />
        <rect x="12.6" y="16.5" width="4.4" height="13.5" rx="1.2" fill="currentColor" />
        <rect x="19.2" y="12" width="4.4" height="18" rx="1.2" fill="currentColor" />
        <rect x="25.8" y="7" width="4.4" height="23" rx="1.2" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="h-8 w-8 text-[#ff7a1a] drop-shadow-[0_0_10px_rgba(255,122,26,0.45)] sm:h-9 sm:w-9"
      aria-hidden="true"
    >
      <path
        d="M13 11L6.5 18L13 25M23 11L29.5 18L23 25M20 8.5L16 27.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getSubtitleTag(exp: ExperienceItem): string {
  if (exp.id === "lpu-mba") return "Postgraduate";
  if (exp.id === "lpu-btech") return "Undergraduate";
  if (exp.location.toLowerCase().includes("remote")) return "Remote";
  return exp.location.split(",")[0];
}

function getCompactStack(exp: ExperienceItem): string[] {
  return exp.stack.slice(0, 5);
}

export function Experience() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (!selectedExp) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedExp(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedExp]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-[#060608] text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -right-24 -top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,115,24,0.22)_0%,rgba(255,90,0,0.08)_40%,transparent_72%)] blur-2xl" />
        <div className="absolute -bottom-28 right-[-80px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(255,110,20,0.26)_0%,rgba(200,65,0,0.09)_42%,transparent_72%)] blur-2xl" />
        <div className="absolute left-[-120px] top-[28%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,110,20,0.14)_0%,transparent_70%)] blur-2xl" />
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <defs>
            <linearGradient id="expArc1" x1="0.4" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#ff7a1a" stopOpacity="0" />
              <stop offset="50%" stopColor="#ff8a2a" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ff5500" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="expArc2" x1="0.5" y1="1" x2="1" y2="0.2">
              <stop offset="0%" stopColor="#ff7a1a" stopOpacity="0" />
              <stop offset="55%" stopColor="#ff7a1a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffae5c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M660 -40 Q 1080 180 1480 420"
            stroke="url(#expArc1)"
            strokeWidth="1.6"
          />
          <path
            d="M780 -60 Q 1140 240 1490 560"
            stroke="url(#expArc1)"
            strokeWidth="0.9"
            opacity="0.6"
          />
          <path
            d="M900 940 Q 1240 640 1480 260"
            stroke="url(#expArc2)"
            strokeWidth="1.2"
            opacity="0.65"
          />
        </svg>
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#060608] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#060608] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-4 pb-8 pt-20 sm:px-8 sm:pb-10 lg:pb-7 lg:pt-[84px]">
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-start sm:justify-between lg:mb-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#ff8a36] sm:text-xs">
                MY JOURNEY
              </span>
              <span
                aria-hidden="true"
                className="h-px w-20 bg-gradient-to-r from-[#ff7a1a]/75 to-transparent sm:w-28"
              />
            </div>
            <h2
              id="experience-heading"
              className="mt-1 font-serif text-[2.4rem] font-normal leading-[1.02] tracking-[-0.02em] text-white sm:text-[3rem] lg:text-[3.25rem]"
            >
              <span className="text-[#ff8326] drop-shadow-[0_0_24px_rgba(255,122,26,0.38)]">
                E
              </span>
              xperience
            </h2>
            <p className="mt-2 max-w-[440px] text-[13px] leading-snug text-white/65 sm:text-[14px]">
              Building impactful products, crafting intelligent solutions, and
              turning ideas into reality.
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="inline-flex h-10 w-fit items-center gap-2 self-start rounded-full border border-[#ff7a1a]/70 bg-[#120b06]/80 px-5 text-[13px] font-medium text-white shadow-[0_0_22px_rgba(255,115,24,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all hover:border-[#ff9d4d] hover:shadow-[0_0_30px_rgba(255,122,26,0.42)] sm:mt-1"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#ff8f3a]" aria-hidden="true" />
          </button>
        </div>

        <div className="relative pl-8 sm:pl-11">
          <div
            aria-hidden="true"
            className="absolute -top-4 bottom-[-12px] left-[9px] w-[1.5px] bg-gradient-to-b from-transparent via-[#ff7a1a]/85 to-transparent sm:left-[10px]"
          />

          <div className="space-y-3 sm:space-y-3.5">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: reducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedExp(exp)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedExp(exp);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${exp.role} at ${exp.organization}`}
                className="group relative cursor-pointer rounded-2xl border border-[#ff7a1a]/30 bg-[linear-gradient(100deg,rgba(20,14,10,0.88)_0%,rgba(12,10,9,0.86)_58%,rgba(18,11,7,0.88)_100%)] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_30px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all duration-300 hover:border-[#ff8a36]/70 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_28px_rgba(255,115,24,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a1a] sm:px-6 sm:py-3.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[28px] top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border-[1.75px] border-[#ff8a36] bg-[#060608] shadow-[0_0_12px_rgba(255,122,26,0.85)] transition-transform duration-300 group-hover:scale-110 sm:-left-[39px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff9b4a]" />
                </span>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                  <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-6">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[linear-gradient(145deg,rgba(36,28,22,0.75)_0%,rgba(14,12,11,0.92)_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_8px_18px_rgba(0,0,0,0.45)] transition-colors group-hover:border-[#ff7a1a]/35 sm:h-[68px] sm:w-[68px] sm:rounded-2xl">
                      <ExperienceTileIcon id={exp.id} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.1rem] font-medium leading-tight tracking-[-0.01em] text-white sm:text-[1.32rem]">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] sm:text-[13px]">
                        <span className="font-medium text-[#ff9340]">
                          {exp.organization}
                        </span>
                        <span className="mx-1.5 text-white/35">·</span>
                        <span className="text-white/55">
                          {getSubtitleTag(exp)}
                        </span>
                      </p>
                      <p className="mt-1.5 line-clamp-2 max-w-[560px] text-[12px] leading-[1.42] text-white/60 sm:text-[12.5px]">
                        {exp.summary}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {getCompactStack(exp).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.13] bg-white/[0.03] px-2.5 py-[2px] text-[10.5px] font-medium text-white/75 transition-colors group-hover:border-white/[0.2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-between sm:self-stretch sm:py-0.5">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ff7a1a]/35 bg-[#ff7a1a]/[0.07] px-3 py-1 text-[11px] font-medium text-white/85 sm:text-[11.5px]">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#ff8a36]"
                        aria-hidden="true"
                      />
                      <span>{exp.period}</span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#ff7a1a]/45 bg-[#120b06]/70 text-[#ff903a] transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-[#ff9d4d] group-hover:bg-[#ff7a1a]/15 group-hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-[#ff7a1a]/40 bg-[#0d0a08] p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(255,115,24,0.12)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <ExperienceTileIcon id={selectedExp.id} />
                  </div>
                  <div>
                    <h3
                      id="exp-modal-title"
                      className="font-serif text-xl font-medium text-white sm:text-2xl"
                    >
                      {selectedExp.role}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/65">
                      <span className="font-medium text-[#ff9340]">
                        {selectedExp.organization}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#ff8a36]" />
                        {selectedExp.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#ff8a36]" />
                        {selectedExp.period}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedExp(null)}
                  aria-label="Close details"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#ff7a1a]/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/75">
                {selectedExp.summary}
              </p>

              <ul className="mt-4 space-y-2.5">
                {selectedExp.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff8a36]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {selectedExp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#ff7a1a]/25 bg-[#ff7a1a]/[0.06] px-3 py-1 text-[11px] font-medium text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
