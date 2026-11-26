"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Download } from "lucide-react";
import { siteConfig } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement | null>(null);
  const fillTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !footerRef.current || !fillTextRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fillTextRef.current,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 88%",
            end: "bottom 96%",
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer ref={footerRef} className="border-t border-border bg-surface/40">
      {/* Large Outlined "ADITYA SINGHAL" Text that Fills with Color on Scroll */}
      <div className="mx-auto max-w-7xl overflow-hidden px-4 pt-12 pb-6 sm:px-8 sm:pt-16">
        <div className="relative select-none text-center">
          <span
            aria-hidden="true"
            style={{ WebkitTextStroke: "1.5px var(--border)" }}
            className="block font-display text-[clamp(2.4rem,9.2vw,8.5rem)] font-extrabold leading-none tracking-tighter text-transparent"
          >
            ADITYA SINGHAL
          </span>
          <span
            ref={fillTextRef}
            style={
              reducedMotion ? undefined : { clipPath: "inset(0 100% 0 0)" }
            }
            className="pointer-events-none absolute inset-0 block font-display text-[clamp(2.4rem,9.2vw,8.5rem)] font-extrabold leading-none tracking-tighter text-accent"
          >
            ADITYA SINGHAL
          </span>
        </div>
      </div>

      {/* Bottom Controls & Copyright Strip */}
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-border/70 px-4 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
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
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-4 py-2 font-mono text-xs text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>

          {siteConfig.socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={
                social.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="link-underline font-mono text-xs text-muted transition-colors hover:text-fg"
            >
              {social.label}
            </a>
          ))}

          <MagneticButton
            onClick={() => scrollTo(0)}
            ariaLabel="Scroll back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 font-mono text-xs text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
