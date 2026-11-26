"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap } from "lucide-react";
import { experiences } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitText } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".timeline-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-7xl border-t border-border px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
            02 — EXPERIENCE &amp; EDUCATION
          </p>
          <h2
            id="experience-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg"
          >
            <SplitText text="Where I've built & shipped." />
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-muted">
          Production engineering in Bangalore, remote generative media direction,
          and continuous computer science + analytics training.
        </p>
      </div>

      <div ref={containerRef} className="relative pl-8 sm:pl-12">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-3 top-2 w-px bg-border sm:left-4"
        />
        {/* Animated self-drawing spine (transform scaleY only = 60fps) */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute bottom-0 left-3 top-2 w-px origin-top bg-accent will-change-transform sm:left-4"
        />

        <div className="space-y-10">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="timeline-card relative rounded-2xl border border-border bg-surface/65 p-6 sm:p-8 transition-colors hover:border-accent/40"
            >
              {/* Timeline Node Marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[2.15rem] top-8 flex h-7 w-7 items-center justify-center rounded-full border border-accent bg-bg text-accent sm:-left-[2.95rem]"
              >
                {exp.type === "work" ? (
                  <Briefcase className="h-3.5 w-3.5" />
                ) : (
                  <GraduationCap className="h-3.5 w-3.5" />
                )}
              </span>

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-fg">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {exp.organization} ·{" "}
                    <span className="text-muted">{exp.location}</span>
                  </p>
                </div>
                <span className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-xs text-muted">
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
                {exp.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {exp.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-fg/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
