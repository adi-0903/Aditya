"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Database,
  Eye,
  Image as ImageIcon,
  Layers,
  Play,
  Smartphone,
  Zap,
} from "lucide-react";
import { CapabilityGroup, capabilitiesData } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function CapabilityTileIcon({ id }: { id: CapabilityGroup["id"] }) {
  if (id === "ai") return <Cpu className="h-5 w-5" aria-hidden="true" />;
  if (id === "fullstack")
    return <Layers className="h-5 w-5" aria-hidden="true" />;
  if (id === "mobile-realtime")
    return <Smartphone className="h-5 w-5" aria-hidden="true" />;
  return <ImageIcon className="h-5 w-5" aria-hidden="true" />;
}

function MeterBrandIcon({ name }: { name: string }) {
  if (name.startsWith("Python")) {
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
  }
  if (name.startsWith("React")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0"
        fill="none"
        stroke="#61DAFB"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="1.9" fill="#61DAFB" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (name.startsWith("LLMs")) {
    return <Eye className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />;
  }
  if (name.startsWith("PostgreSQL")) {
    return (
      <Database className="h-5 w-5 shrink-0 text-[#ff8430]" aria-hidden="true" />
    );
  }
  if (name.startsWith("Generative AI")) {
    return (
      <Play
        className="h-5 w-5 shrink-0 text-violet-400"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    );
  }
  return <Zap className="h-5 w-5 shrink-0 text-indigo-400" aria-hidden="true" />;
}

const COMPACT_SUBTITLES: Record<CapabilityGroup["id"], string> = {
  ai: "Production LLM systems, vision pipelines and real-time inference.",
  fullstack: "Resilient APIs and scalable web platforms, built for production.",
  "mobile-realtime":
    "Offline-first mobile experiences and low-latency communication.",
  genai: "Commercial AI films, visual campaigns and reusable brand systems.",
};

const COMPACT_TOOLS: Record<CapabilityGroup["id"], string[]> = {
  ai: ["Python", "LLMs & RAG", "YOLOv8 / OpenCV", "Gemini Vision", "ML Inference"],
  fullstack: [
    "Django REST",
    "FastAPI",
    "React / Next.js",
    "TypeScript",
    "PostgreSQL",
    "Celery & Redis",
    "CI/CD",
  ],
  "mobile-realtime": [
    "React Native (Expo)",
    "WebRTC / LiveKit",
    "Jitsi & WebSockets",
    "Offline PWAs",
    "IndexedDB",
  ],
  genai: [
    "Higgsfield",
    "Adobe Firefly",
    "Flux",
    "Midjourney",
    "Parameterized Pipelines",
  ],
};

function CapabilityCard({
  group,
  showPractice,
  onToggle,
}: {
  group: CapabilityGroup;
  showPractice: boolean;
  onToggle?: () => void;
}) {
  const { scrollTo } = useSmoothScroll();

  return (
    <article
      onClick={onToggle}
      role={onToggle ? "button" : undefined}
      tabIndex={onToggle ? 0 : undefined}
      onKeyDown={
        onToggle
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggle();
              }
            }
          : undefined
      }
      className={`group rounded-2xl border border-[#ff7a1a]/30 bg-[linear-gradient(115deg,rgba(18,12,9,0.9)_0%,rgba(10,9,8,0.88)_62%,rgba(18,11,7,0.9)_100%)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_30px_-20px_rgba(0,0,0,0.95)] backdrop-blur-md transition-all duration-300 hover:border-[#ff8e3a]/65 ${
        onToggle ? "cursor-pointer" : ""
      } sm:px-5 sm:py-4`}
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ff7a1a]/40 bg-[#ff7a1a]/[0.08] text-[#ff8732]">
          <CapabilityTileIcon id={group.id} />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.04em] text-white sm:text-[15.5px]">
            {group.title}
          </h3>
          <p className="mt-0.5 text-[11.5px] leading-snug text-white/60 sm:text-[12px]">
            {COMPACT_SUBTITLES[group.id]}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {COMPACT_TOOLS[group.id].map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-white/14 bg-white/[0.04] px-2.5 py-[2px] text-[10px] font-medium text-white/80"
          >
            {tool}
          </span>
        ))}
      </div>

      {showPractice && (
        <div className="mt-3 border-t border-white/10 pt-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ff8732]">
            In Practice
          </p>
          <ul className="mt-1.5 space-y-1">
            {group.proofs.map((proof) => (
              <li key={proof.summary}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollTo(proof.href);
                  }}
                  className="flex items-start gap-2 text-left text-[11px] leading-[1.35] text-white/75 transition-colors hover:text-white"
                >
                  <Play
                    aria-hidden="true"
                    className="mt-[3px] h-2.5 w-2.5 shrink-0 fill-[#ff7a1a] text-[#ff7a1a]"
                  />
                  <span>{proof.summary}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export function Skills() {
  const reducedMotion = useReducedMotion();
  const [expandedCompactId, setExpandedCompactId] = useState<string | null>(
    null
  );

  const aiGroup = capabilitiesData.groups.find((g) => g.id === "ai");
  const fullstackGroup = capabilitiesData.groups.find(
    (g) => g.id === "fullstack"
  );
  const mobileGroup = capabilitiesData.groups.find(
    (g) => g.id === "mobile-realtime"
  );
  const genaiGroup = capabilitiesData.groups.find((g) => g.id === "genai");

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#050507] text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,115,24,0.16)_0%,transparent_72%)] blur-2xl" />
        <div className="absolute -bottom-24 left-[20%] h-[300px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,110,20,0.12)_0%,transparent_72%)] blur-2xl" />
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
          className="absolute inset-0 h-full w-full opacity-40"
        >
          <defs>
            <linearGradient id="capArc" x1="0.4" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#ff7a1a" stopOpacity="0" />
              <stop offset="55%" stopColor="#ff8a2a" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ff5500" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M720 120 Q 1160 -20 1460 220"
            stroke="url(#capArc)"
            strokeWidth="1.2"
          />
          <path
            d="M960 880 Q 1260 720 1460 440"
            stroke="url(#capArc)"
            strokeWidth="1"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 pb-5 pt-20 sm:px-7 lg:pb-4 lg:pt-[74px]">
        <div className="mb-3.5">
          <div className="flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#ff8a36] sm:text-[11px]">
            <span className="h-2 w-2 rounded-full bg-[#ff7a1a] shadow-[0_0_10px_#ff7a1a]" />
            <span>05 / Capabilities</span>
            <span
              aria-hidden="true"
              className="h-px w-24 bg-gradient-to-r from-[#ff7a1a]/65 to-transparent"
            />
          </div>

          <h2
            id="skills-heading"
            className="mt-1.5 font-display text-[1.95rem] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[2.4rem] lg:text-[2.6rem]"
          >
            Four disciplines.{" "}
            <span className="text-[#ff6f1e] drop-shadow-[0_0_24px_rgba(255,111,30,0.38)]">
              One end-to-end builder.
            </span>
          </h2>

          <p className="mt-1 text-[12px] text-white/62 sm:text-[12.5px]">
            Engineering intelligent products and cinematic AI experiences—from
            architecture to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-3">
            {aiGroup && <CapabilityCard group={aiGroup} showPractice />}
            {mobileGroup && (
              <CapabilityCard
                group={mobileGroup}
                showPractice={expandedCompactId === mobileGroup.id}
                onToggle={() =>
                  setExpandedCompactId((prev) =>
                    prev === mobileGroup.id ? null : mobileGroup.id
                  )
                }
              />
            )}
          </div>

          <div className="flex flex-col gap-3">
            {fullstackGroup && (
              <CapabilityCard
                group={fullstackGroup}
                showPractice={expandedCompactId === fullstackGroup.id}
                onToggle={() =>
                  setExpandedCompactId((prev) =>
                    prev === fullstackGroup.id ? null : fullstackGroup.id
                  )
                }
              />
            )}
            {genaiGroup && <CapabilityCard group={genaiGroup} showPractice />}
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-[#ff7a1a]/30 bg-[linear-gradient(100deg,rgba(18,12,9,0.9)_0%,rgba(10,9,8,0.88)_55%,rgba(18,11,7,0.9)_100%)] px-4 py-3 backdrop-blur-md sm:px-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-3.5 w-[3px] rounded-full bg-[#ff7a1a]"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff9340]">
                Proficiency Matrix
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[10.5px] text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff6f1e]" />
                Expert
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Advanced
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                Working Knowledge
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {capabilitiesData.skillMeters.map((item, idx) => {
              const badgeCls =
                item.level === "Expert"
                  ? "border-[#ff7a1a]/45 bg-[#ff7a1a]/12 text-[#ff9a4a]"
                  : item.level === "Advanced"
                    ? "border-amber-400/45 bg-amber-400/12 text-amber-300"
                    : "border-sky-400/45 bg-sky-400/12 text-sky-300";

              const barCls =
                item.level === "Expert"
                  ? "from-[#ff5a14] via-[#ff7a1a] to-[#ffb366]"
                  : item.level === "Advanced"
                    ? "from-[#d97706] via-[#f59e0b] to-[#fde68a]"
                    : "from-[#0284c7] via-[#38bdf8] to-[#7dd3fc]";

              return (
                <div
                  key={item.name}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#090808]/85 px-3 py-2"
                >
                  <MeterBrandIcon name={item.name} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[11.5px] font-semibold text-white">
                        {item.name}
                      </p>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-[1px] text-[9px] font-medium ${badgeCls}`}
                      >
                        {item.level === "Working knowledge"
                          ? "Working Knowledge"
                          : item.level}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-2.5">
                      <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.65,
                            delay: reducedMotion ? 0 : idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ width: `${item.progress}%` }}
                          className={`h-full origin-left rounded-full bg-gradient-to-r ${barCls}`}
                        />
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-white/65">
                        {item.dots}/5
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-[#ff7a1a]/30 bg-[linear-gradient(100deg,rgba(18,12,9,0.9)_0%,rgba(10,9,8,0.88)_55%,rgba(18,11,7,0.9)_100%)] px-4 py-3 backdrop-blur-md lg:flex-row lg:items-center lg:gap-6 lg:px-5">
          <div className="flex shrink-0 items-center gap-2.5 lg:w-[140px]">
            <span
              aria-hidden="true"
              className="h-4 w-[3px] rounded-full bg-[#ff7a1a]"
            />
            <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff9340]">
              How I Work
            </span>
          </div>

          <div className="relative grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 right-8 top-3 hidden h-px bg-gradient-to-r from-[#ff7a1a]/70 via-[#ff7a1a]/45 to-transparent lg:block"
            />
            {capabilitiesData.processSteps.map((step) => (
              <div key={step.index} className="relative">
                <span className="relative z-10 inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#ff8430] bg-[#0b0908] font-mono text-[10px] font-semibold text-[#ff9b4a] shadow-[0_0_10px_rgba(255,122,26,0.35)]">
                  {step.index}
                </span>
                <h3 className="mt-1.5 font-display text-[12px] font-bold uppercase tracking-[0.06em] text-white">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-[10.5px] leading-snug text-white/60">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
