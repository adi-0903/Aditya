"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Cpu,
  ExternalLink,
  Eye,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  Star,
  X,
  Zap,
} from "lucide-react";
import { ProjectItem, projects } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProjectModal } from "@/components/sections/ProjectModal";

type FilterKey = "all" | "fullstack" | "ai" | "vision";

interface ProjectMeta {
  image: string;
  imageAlt: string;
  shortDescription: string;
  compactTags: string[];
  filterKeys: Exclude<FilterKey, "all">[];
  primaryLabel?: string;
}

const PROJECT_META: Record<string, ProjectMeta> = {
  "ember-stone": {
    image: "/images/projects/ember-stone-showcase.jpg",
    imageAlt: "Ember & Stone smoked cocktail on dark obsidian bar table",
    shortDescription:
      "Full-stack luxury dining & cocktail alchemy platform with QR VIP check-in.",
    compactTags: ["React 19", "TypeScript", "Vite", "Express"],
    filterKeys: ["fullstack"],
    primaryLabel: "Live Site",
  },
  "heritage-brews": {
    image: "/images/projects/heritage-brews-showcase.jpg",
    imageAlt: "Golden Indian heritage palace reflected in calm lake water",
    shortDescription:
      "Archival luxury e-commerce celebrating 130 years of Indian tea & coffee.",
    compactTags: ["React 19", "Django REST", "Neon DB", "OAuth"],
    filterKeys: ["fullstack"],
    primaryLabel: "Live Site",
  },
  mentiq: {
    image: "/images/projects/mentiq-showcase.jpg",
    imageAlt: "MentIQ e-learning dashboard displayed on dark studio monitor",
    shortDescription:
      "Tri-platform AI e-learning ecosystem with Groq Llama 3 tutoring, live Jitsi classrooms, and WebSocket chat.",
    compactTags: ["Groq Llama 3", "Django REST", "Redis", "React Native"],
    filterKeys: ["fullstack", "ai"],
    primaryLabel: "Live Demo",
  },
  "mind-matrix": {
    image: "/images/projects/mind-matrix-showcase.jpg",
    imageAlt: "Mind Matrix dark editorial blog interface preview",
    shortDescription:
      "Full-stack blogging, structured series & community events platform.",
    compactTags: ["React", "Django REST", "Neon DB", "JWT"],
    filterKeys: ["fullstack"],
    primaryLabel: "Live Site",
  },
  "kisan-sathi": {
    image: "/images/projects/kisan-sathi-logo.png",
    imageAlt: "Kisan Sathi official logo — green and gold wheat held by caring hands",
    shortDescription:
      "Offline-first multilingual AI agritech PWA with Gemini Vision diagnosis.",
    compactTags: ["Gemini Vision", "React 19", "IndexedDB", "PWA"],
    filterKeys: ["ai", "fullstack"],
    primaryLabel: "Live Site",
  },
  "ai-parking-analytics": {
    image: "/images/projects/ai-parking-showcase.jpg",
    imageAlt: "Top-down drone parking lot with glowing occupancy bounding boxes",
    shortDescription:
      "Aerial drone parking occupancy detection with auto-derived slot overlays.",
    compactTags: ["Python", "OpenCV", "YOLOv8"],
    filterKeys: ["ai", "vision"],
  },
  "face-expression-detector": {
    image: "/images/projects/face-expression-showcase.jpg",
    imageAlt: "Portrait with glowing facial landmark mesh for expression detection",
    shortDescription:
      "Real-time face recognition, emotion & gender detection pipeline.",
    compactTags: ["YOLOv8", "FaceNet", "DeepFace", "OpenCV"],
    filterKeys: ["ai", "vision"],
  },
};

const FILTER_OPTIONS: Array<{
  key: FilterKey;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: "all", label: "All Projects", Icon: LayoutGrid },
  { key: "fullstack", label: "Full-Stack", Icon: Globe },
  { key: "ai", label: "AI / ML", Icon: BrainCircuit },
  { key: "vision", label: "Computer Vision", Icon: Eye },
];

const BANNER_STATS = [
  { value: "21", label: "Microservices", icon: "layers" as const },
  { value: "<200ms", label: "API Latency", icon: "zap" as const },
  { value: "17", label: "API Route Groups", icon: "cpu" as const },
];

function hydrateProject(project: ProjectItem) {
  const meta = PROJECT_META[project.id];
  return {
    ...project,
    image: meta?.image ?? project.image,
    imageAlt: meta?.imageAlt ?? project.imageAlt,
    shortDescription: meta?.shortDescription ?? project.tagline,
    compactTags: meta?.compactTags ?? project.stack.slice(0, 4),
    filterKeys: meta?.filterKeys ?? ["fullstack"],
    primaryLabel: meta?.primaryLabel ?? "Live Demo",
  };
}

type HydratedProject = ReturnType<typeof hydrateProject>;

const ALL_REAL_PROJECTS: HydratedProject[] = projects.map(hydrateProject);
const FEATURED_BANNER =
  ALL_REAL_PROJECTS.find((p) => p.id === "mentiq") ?? ALL_REAL_PROJECTS[0];
const GRID_PROJECTS = ALL_REAL_PROJECTS.filter((p) => p.id !== "mentiq");

function StatIcon({ type }: { type: "layers" | "zap" | "cpu" }) {
  if (type === "zap") {
    return <Zap className="h-4 w-4 text-[#ff8a36]" aria-hidden="true" />;
  }
  if (type === "cpu") {
    return <Cpu className="h-4 w-4 text-[#ff8a36]" aria-hidden="true" />;
  }
  return <Layers className="h-4 w-4 text-[#ff8a36]" aria-hidden="true" />;
}

export function Projects() {
  const reducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [showAllModal, setShowAllModal] = useState(false);

  useEffect(() => {
    if (!showAllModal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowAllModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showAllModal]);

  const filteredCards = useMemo(() => {
    if (activeFilter === "all") return GRID_PROJECTS;
    return ALL_REAL_PROJECTS.filter((p) => p.filterKeys.includes(activeFilter));
  }, [activeFilter]);

  const showBanner = activeFilter === "all";

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#060608] text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/Futuristic Amber Planetary Horizon.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right-bottom opacity-45"
        />
        <div className="absolute -right-28 top-14 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,115,24,0.28)_0%,rgba(220,75,0,0.09)_42%,transparent_72%)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(6,6,8,0.94)_0%,rgba(6,6,8,0.78)_48%,rgba(6,6,8,0.5)_100%)]" />
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <defs>
            <linearGradient id="projArc" x1="0.3" y1="0" x2="0.9" y2="0.6">
              <stop offset="0%" stopColor="#ff7a1a" stopOpacity="0" />
              <stop offset="52%" stopColor="#ff9438" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ff6500" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M420 90 Q 940 -80 1220 260"
            stroke="url(#projArc)"
            strokeWidth="1.4"
          />
          <path
            d="M900 260 Q 1240 160 1500 320"
            stroke="url(#projArc)"
            strokeWidth="1.1"
            opacity="0.7"
          />
        </svg>
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#060608] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#060608] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 pb-5 pt-20 sm:px-7 lg:pb-4 lg:pt-[76px]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#ff8a36] sm:text-[11px]">
                MY CREATIONS
              </span>
              <span
                aria-hidden="true"
                className="h-px w-20 bg-gradient-to-r from-[#ff7a1a]/75 to-transparent sm:w-28"
              />
            </div>
            <h2
              id="projects-heading"
              className="mt-0.5 font-serif text-[2.35rem] font-normal leading-[1.02] tracking-[-0.02em] text-white sm:text-[2.95rem] lg:text-[3.1rem]"
            >
              <span className="text-[#ff8326] drop-shadow-[0_0_24px_rgba(255,122,26,0.42)]">
                P
              </span>
              rojects
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="inline-flex h-10 w-fit items-center gap-2 self-start rounded-full border border-[#ff7a1a]/70 bg-[#120b06]/80 px-5 text-[12.5px] font-medium text-white shadow-[0_0_24px_rgba(255,115,24,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all hover:border-[#ff9d4d] hover:shadow-[0_0_32px_rgba(255,122,26,0.46)] sm:mt-1"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#ff8f3a]" aria-hidden="true" />
          </button>
        </div>

        <div className="mb-3.5 mt-2 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[390px] text-[12px] leading-snug text-white/65 sm:text-[12.5px]">
            Seven production builds spanning luxury e-commerce, distributed AI
            EdTech, real-time computer vision, and Gemini Vision agritech.
          </p>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map(({ key, label, Icon }) => {
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(key)}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-medium transition-all ${
                    isActive
                      ? "border-[#ff9d4d]/85 bg-[linear-gradient(95deg,rgba(199,86,13,0.92)_0%,rgba(255,122,26,0.38)_55%,rgba(24,14,7,0.9)_100%)] text-white shadow-[0_0_20px_rgba(255,115,24,0.28)]"
                      : "border-white/15 bg-[#0c0a09]/80 text-white/75 hover:border-[#ff7a1a]/50 hover:text-white"
                  }`}
                >
                  {key !== "all" && (
                    <Icon
                      className="h-3.5 w-3.5 text-white/75"
                      aria-hidden="true"
                    />
                  )}
                  <span>{label}</span>
                </button>
              );
            })}
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-gradient-to-r from-[#ff7a1a]/50 to-transparent xl:inline-block"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCards.map((project) => (
              <motion.article
                key={project.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View case study for ${project.title}`}
                className="group relative flex min-h-[164px] cursor-pointer overflow-hidden rounded-2xl border border-[#ff7a1a]/32 bg-[linear-gradient(115deg,rgba(18,12,9,0.9)_0%,rgba(11,9,8,0.88)_62%,rgba(20,12,7,0.9)_100%)] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_30px_-20px_rgba(0,0,0,0.95)] backdrop-blur-md transition-all duration-300 hover:border-[#ff8e3a]/75 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_26px_rgba(255,115,24,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a1a] sm:gap-3"
              >
                <div
                  className={`relative h-[142px] w-[128px] shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-[146px] sm:w-[43%] ${
                    project.id === "kisan-sathi"
                      ? "bg-[radial-gradient(circle_at_center,rgba(35,107,56,0.52)_0%,rgba(6,22,12,0.98)_76%)]"
                      : "bg-[#0d0d10]"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 40vw, 220px"
                    className={`transition-transform duration-500 ease-out group-hover:scale-105 ${
                      project.id === "kisan-sathi"
                        ? "object-contain p-3.5 drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)]"
                        : "object-cover"
                    }`}
                  />
                  <span className="absolute left-1.5 top-1.5 rounded-full border border-white/15 bg-black/65 px-1.5 py-[1px] font-mono text-[9px] text-white/90 backdrop-blur-sm">
                    {project.index}
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between pl-2.5 sm:pl-0">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9.5px] font-medium uppercase tracking-wider text-[#ff8f3a]">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-0.5 line-clamp-2 font-sans text-[14.5px] font-semibold leading-[1.18] tracking-[-0.01em] text-white sm:text-[15.5px]">
                      {project.title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[11px] leading-[1.35] text-white/62">
                      {project.shortDescription}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {project.compactTags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/14 bg-white/[0.04] px-2 py-[1px] text-[9.5px] font-medium text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2 pt-1">
                    <div className="flex min-w-0 items-center gap-2 text-[10px] text-white/75">
                      {project.liveUrl && (
                        <>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex shrink-0 items-center gap-1 transition-colors hover:text-[#ff9c4a]"
                          >
                            <ExternalLink
                              className="h-2.5 w-2.5 text-[#ff8f3a]"
                              aria-hidden="true"
                            />
                            <span>{project.primaryLabel}</span>
                          </a>
                          <span aria-hidden="true" className="text-white/25">
                            |
                          </span>
                        </>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex shrink-0 items-center gap-1 transition-colors hover:text-[#ff9c4a]"
                      >
                        <Github className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>View Code</span>
                      </a>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#ff7a1a]/50 bg-[#120b06]/80 text-[#ff9340] transition-all group-hover:translate-x-0.5 group-hover:border-[#ff9d4d] group-hover:bg-[#ff7a1a]/20 group-hover:text-white"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {showBanner && (
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedProject(FEATURED_BANNER)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedProject(FEATURED_BANNER);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`View case study for ${FEATURED_BANNER.title}`}
            className="group mt-3 flex cursor-pointer flex-col gap-3 rounded-2xl border border-[#ff7a1a]/38 bg-[linear-gradient(100deg,rgba(14,10,8,0.92)_0%,rgba(11,9,8,0.9)_62%,rgba(26,14,7,0.9)_100%)] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_16px_38px_-22px_rgba(0,0,0,0.95)] backdrop-blur-md transition-all duration-300 hover:border-[#ff9340]/80 hover:shadow-[0_0_32px_rgba(255,115,24,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a1a] lg:flex-row lg:items-center lg:gap-5 lg:p-3"
          >
            <div className="relative h-[126px] w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#08080a] lg:h-[118px] lg:w-[275px]">
              <Image
                src={FEATURED_BANNER.image}
                alt={FEATURED_BANNER.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 275px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute left-2 top-2 rounded-full border border-white/15 bg-black/65 px-2 py-[1px] font-mono text-[9.5px] text-white/90 backdrop-blur-sm">
                {FEATURED_BANNER.index}
              </span>
            </div>

            <div className="min-w-0 flex-1 px-1 lg:px-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#ff9d4d]/45 bg-[linear-gradient(90deg,rgba(215,95,12,0.55),rgba(130,52,8,0.45))] px-2.5 py-[1px] text-[10px] font-semibold text-[#ffd3a8]">
                  <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  <span>Featured Flagship</span>
                </span>
                <span className="text-[10.5px] font-medium text-white/50">
                  {FEATURED_BANNER.year}
                </span>
              </div>

              <h3 className="mt-1 font-sans text-[17px] font-semibold leading-tight text-white sm:text-[18.5px]">
                {FEATURED_BANNER.title}
              </h3>

              <p className="mt-1 max-w-[560px] text-[11.5px] leading-snug text-white/65 sm:text-[12px]">
                {FEATURED_BANNER.shortDescription}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <div className="flex flex-wrap gap-1.5">
                  {FEATURED_BANNER.compactTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-[1px] text-[10px] font-medium text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 text-[10.5px] text-white/78">
                  {FEATURED_BANNER.liveUrl && (
                    <>
                      <a
                        href={FEATURED_BANNER.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 transition-colors hover:text-[#ff9c4a]"
                      >
                        <ExternalLink
                          className="h-3 w-3 text-[#ff8f3a]"
                          aria-hidden="true"
                        />
                        <span>{FEATURED_BANNER.primaryLabel}</span>
                      </a>
                      <span aria-hidden="true" className="text-white/25">
                        |
                      </span>
                    </>
                  )}
                  <a
                    href={FEATURED_BANNER.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#ff9c4a]"
                  >
                    <Github className="h-3 w-3" aria-hidden="true" />
                    <span>View Code</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-1 pt-2.5 lg:border-l lg:border-t-0 lg:pl-6 lg:pr-2 lg:pt-0">
              <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-1.5">
                {BANNER_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-2.5">
                    <StatIcon type={stat.icon} />
                    <div className="leading-none">
                      <p className="text-[12.5px] font-semibold text-white">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[10px] text-white/55">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ff7a1a]/50 bg-[#120b06]/80 text-[#ff9340] transition-all group-hover:translate-x-0.5 group-hover:border-[#ff9d4d] group-hover:bg-[#ff7a1a]/20 group-hover:text-white"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </motion.article>
        )}

        <div className="mt-3 flex items-center justify-center gap-4">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-transparent to-white/12"
          />
          <p className="font-sans text-[11px] tracking-[0.06em] text-white/50">
            Building. Exploring. Innovating.
          </p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-l from-transparent to-white/12"
          />
        </div>
      </div>

      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAllModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-projects-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#ff7a1a]/35 bg-[#0a0807] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#ff8a36]">
                    Complete Archive
                  </p>
                  <h3
                    id="all-projects-title"
                    className="mt-0.5 font-serif text-2xl font-normal text-white sm:text-3xl"
                  >
                    All Projects ({ALL_REAL_PROJECTS.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  aria-label="Close all projects modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-[#ff7a1a] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {ALL_REAL_PROJECTS.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setShowAllModal(false);
                      setSelectedProject(item);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setShowAllModal(false);
                        setSelectedProject(item);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="group cursor-pointer overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] text-left transition hover:border-[#ff7a1a]/60"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden ${
                        item.id === "kisan-sathi"
                          ? "bg-[radial-gradient(circle_at_center,rgba(35,107,56,0.52)_0%,rgba(6,22,12,0.98)_76%)]"
                          : "bg-black"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className={`transition-transform duration-500 group-hover:scale-105 ${
                          item.id === "kisan-sathi"
                            ? "object-contain p-5 drop-shadow-[0_8px_22px_rgba(0,0,0,0.55)]"
                            : "object-cover"
                        }`}
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="text-[10px] uppercase tracking-wider text-[#ff8a36]">
                        {item.index} · {item.year}
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-[11.5px] text-white/60">
                        {item.shortDescription}
                      </p>
                      <div className="mt-3 flex items-center gap-3 text-[11px] text-white/80">
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 hover:text-[#ff9c4a]"
                          >
                            <ExternalLink className="h-3 w-3 text-[#ff8f3a]" />
                            <span>{item.primaryLabel}</span>
                          </a>
                        )}
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 hover:text-[#ff9c4a]"
                        >
                          <Github className="h-3 w-3" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
