"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { ProjectItem } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border bg-bg p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  CASE STUDY {project.index} · {project.category} · {project.year}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-2 font-display text-2xl sm:text-4xl font-bold text-fg"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-muted">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className={`relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border ${
                project.id === "kisan-sathi"
                  ? "bg-[radial-gradient(circle_at_center,rgba(35,107,56,0.5)_0%,rgba(6,22,12,0.98)_76%)]"
                  : "bg-surface"
              }`}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className={
                  project.id === "kisan-sathi"
                    ? "object-contain p-10 drop-shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
                    : "object-cover"
                }
              />
            </div>

            <div className="mt-6 rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 font-mono text-xs sm:text-sm text-fg">
              <span className="font-semibold text-accent">IMPACT METRIC: </span>
              {project.metric}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-surface/60 p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  01 · Problem
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg/90">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface/60 p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  02 · Solution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg/90">
                  {project.solution}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface/60 p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  03 · Outcome
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg/90">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Tech Stack
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-fg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-transform hover:brightness-110"
                >
                  <span>Live Deployment</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Source on GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
