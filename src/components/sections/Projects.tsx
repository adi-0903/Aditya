"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, Maximize2 } from "lucide-react";
import { ProjectItem, projects } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitText } from "@/components/ui/SplitText";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProjectModal } from "@/components/sections/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinnedRef = useRef<HTMLDivElement | null>(null);
  const cardsColRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !cardsColRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-showcase-card");

      cards.forEach((card, idx) => {
        const imageEl = card.querySelector<HTMLElement>(".project-parallax-img");

        // Card scale & opacity reveal on scroll
        gsap.fromTo(
          card,
          { scale: 0.94, opacity: 0.45, y: 28 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              end: "top 40%",
              scrub: 0.5,
            },
          }
        );

        // Inner image parallax
        if (imageEl) {
          gsap.fromTo(
            imageEl,
            { yPercent: -5, scale: 1.06 },
            {
              yPercent: 5,
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // Sync active sidebar index
        ScrollTrigger.create({
          trigger: card,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      // Pinned left rail on desktop viewports
      mm.add("(min-width: 1024px)", () => {
        if (!pinnedRef.current || !cardsColRef.current) return;
        ScrollTrigger.create({
          trigger: cardsColRef.current,
          start: "top 96px",
          end: "bottom bottom-=96px",
          pin: pinnedRef.current,
          pinSpacing: false,
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [reducedMotion]);

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="mx-auto max-w-7xl border-t border-border px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Pinned Left Editorial Rail */}
        <div ref={pinnedRef} className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
            03 — SELECTED CASE STUDIES
          </p>
          <h2
            id="projects-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold leading-[1.05] tracking-tight text-fg"
          >
            <SplitText text="Products engineered for impact." />
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
            Seven production builds spanning luxury heritage e-commerce,
            interactive full-stack web apps, distributed AI EdTech, real-time
            computer vision, and Gemini Vision agritech.
          </p>

          {/* Active Project Telemetry Indicator */}
          <div className="mt-8 hidden rounded-2xl border border-border bg-surface/65 p-5 lg:block">
            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <span>ACTIVE CASE STUDY</span>
              <span className="text-accent">
                {activeProject.index} / 0{projects.length}
              </span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-fg">
              {activeProject.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {activeProject.tagline}
            </p>

            <div className="mt-5 space-y-1.5">
              {projects.map((p, idx) => (
                <a
                  key={p.id}
                  href={`#project-${p.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(`#project-${p.id}`);
                  }}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    idx === activeIndex
                      ? "bg-accent/15 text-accent font-semibold"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  <span>
                    {p.index} · {p.title}
                  </span>
                  <span className="text-[10px] opacity-75">{p.year}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Scrolling Case-Study Cards */}
        <div ref={cardsColRef} className="space-y-10 lg:col-span-8">
          {projects.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="project-showcase-card scroll-mt-24 will-change-transform"
            >
              <TiltCard maxTilt={3.5}>
                <div className="group overflow-hidden rounded-3xl border border-border bg-surface/75 transition-colors hover:border-accent/50">
                  {/* Hover-Zoom Parallax Preview */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    data-cursor="project"
                    aria-label={`Open full case study for ${project.title}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden bg-surface-elevated text-left"
                  >
                    <div className="project-parallax-img relative h-full w-full will-change-transform">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                      <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                        {project.index} · {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md transition-transform group-hover:translate-x-0.5">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Read Case Study</span>
                      </span>
                    </div>
                  </button>

                  {/* Case Study Summary Body */}
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-fg">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base text-muted">
                          {project.tagline}
                        </p>
                      </div>
                      <span className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-xs text-muted">
                        {project.year}
                      </span>
                    </div>

                    {/* Metric Pill */}
                    <div className="mt-5 rounded-xl border border-accent/25 bg-accent/10 px-3.5 py-2 font-mono text-xs text-fg">
                      <span className="font-semibold text-accent">OUTCOME METRIC: </span>
                      {project.metric}
                    </div>

                    {/* Problem -> Solution -> Outcome */}
                    <dl className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">
                          Problem
                        </dt>
                        <dd className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">
                          {project.problem}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">
                          Solution
                        </dt>
                        <dd className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">
                          {project.solution}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">
                          Outcome
                        </dt>
                        <dd className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">
                          {project.outcome}
                        </dd>
                      </div>
                    </dl>

                    {/* Stack + Links */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live deployment`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-1.5 text-xs font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-fg"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
