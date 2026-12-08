"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUp, Download } from "lucide-react";
import { siteConfig } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";

const WORDMARK_CHARS = "ADITYA SINGHAL".split("");

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glowLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    let inView = false;
    let pointerActive = false;
    let pointerX = 0.5; // normalized 0..1
    let smoothX = 0.5;
    let rippleStart = -10000;
    let rippleOriginIdx = 6;
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView && !pointerActive) {
          rippleStart = performance.now();
          rippleOriginIdx = 0;
        }
      },
      { threshold: 0.1 }
    );
    io.observe(stage);

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const onClick = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const norm =
        rect.width > 0
          ? Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
          : 0.5;
      rippleOriginIdx = Math.round(norm * (WORDMARK_CHARS.length - 1));
      rippleStart = performance.now();
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
    stage.addEventListener("click", onClick);

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!inView) return;

      // Auto-sweep warm spotlight gracefully when idle, or track pointer smoothly
      const targetX = pointerActive
        ? pointerX
        : 0.5 + Math.sin(now * 0.00065) * 0.44;
      smoothX += (targetX - smoothX) * 0.12;

      if (glowLineRef.current) {
        glowLineRef.current.style.background = `radial-gradient(420px circle at ${(
          smoothX * 100
        ).toFixed(1)}% 50%, rgba(255, 138, 36, 0.95), rgba(255, 92, 0, 0.25) 45%, transparent 75%)`;
      }

      const rippleElapsed = (now - rippleStart) * 0.001; // seconds
      const totalChars = WORDMARK_CHARS.length;

      for (let i = 0; i < totalChars; i++) {
        const letterEl = letterRefs.current[i];
        if (!letterEl) continue;

        const charPos = i / (totalChars - 1);
        const dist = Math.abs(charPos - smoothX);
        // Smooth bell curve proximity (0..1)
        const proximity = Math.max(0, 1 - dist / 0.24);
        const easedProx = proximity * proximity * (3 - 2 * proximity);

        // Domino wave ripple on scroll-enter or click
        const distFromOrigin = Math.abs(i - rippleOriginIdx);
        const waveAge = rippleElapsed - distFromOrigin * 0.045;
        let rippleLift = 0;
        if (waveAge > 0 && waveAge < 0.75) {
          rippleLift = Math.sin((waveAge / 0.75) * Math.PI) * 18;
        }

        const liftY = -(easedProx * 12 + rippleLift);
        const scale = 1 + easedProx * 0.08 + rippleLift * 0.004;
        const tiltDeg = (charPos - smoothX) * easedProx * 14;

        const transformValue = `translate3d(0, ${liftY.toFixed(
          2
        )}px, 0) scale(${scale.toFixed(3)}) perspective(600px) rotateY(${tiltDeg.toFixed(
          1
        )}deg)`;

        letterEl.style.transform = transformValue;

        // Illuminate letter fill from clean dark metallic graphite -> molten amber-gold
        const hotAlpha = Math.min(1, easedProx * 1.15 + rippleLift * 0.04);
        const r = Math.round(44 + hotAlpha * (255 - 44));
        const g = Math.round(40 + hotAlpha * (148 - 40));
        const b = Math.round(38 + hotAlpha * (46 - 38));

        letterEl.style.color = `rgb(${r}, ${g}, ${b})`;
        letterEl.style.textShadow =
          hotAlpha > 0.16
            ? `0 0 ${(12 + hotAlpha * 22).toFixed(0)}px rgba(255, 115, 0, ${(
                hotAlpha * 0.55
              ).toFixed(2)})`
            : "none";
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("click", onClick);
    };
  }, [reducedMotion]);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060608] text-white">
      {/* Subtle overhead ambient horizon light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-44 w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.14)_0%,transparent_70%)]"
      />

      {/* Compact Kinetic Wordmark Stage */}
      <div
        ref={stageRef}
        className="relative mx-auto max-w-7xl cursor-pointer select-none px-4 pt-8 pb-5 sm:px-8 sm:pt-10 sm:pb-6"
      >
        {/* Standing Kinetic Letters */}
        <div
          aria-label={siteConfig.name}
          className="relative z-10 flex items-baseline justify-center whitespace-nowrap font-display text-[clamp(2rem,6.6vw,5.4rem)] font-extrabold leading-none tracking-tight"
        >
          {WORDMARK_CHARS.map((char, idx) =>
            char === " " ? (
              <span
                key={`space-${idx}`}
                aria-hidden="true"
                className="inline-block w-[0.28em]"
              />
            ) : (
              <span
                key={`top-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                style={{
                  color: reducedMotion ? "#ff8c24" : "rgb(44, 40, 38)",
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            )
          )}
        </div>

        {/* Glowing Molten Horizon Laser Line */}
        <div className="relative mx-auto mt-3 h-[2px] w-full max-w-4xl overflow-hidden bg-white/[0.08]">
          <div
            ref={glowLineRef}
            aria-hidden="true"
            className="h-full w-full"
            style={
              reducedMotion
                ? {
                    background:
                      "linear-gradient(90deg, transparent, #ff8a24, transparent)",
                  }
                : undefined
            }
          />
        </div>
      </div>

      {/* Bottom Controls & Copyright Strip */}
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-4 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs text-white/55">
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
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white transition-colors hover:border-[#ff7a1a] hover:text-[#ff942e]"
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
              className="link-underline font-mono text-xs text-white/60 transition-colors hover:text-white"
            >
              {social.label}
            </a>
          ))}

          <MagneticButton
            onClick={() => scrollTo(0)}
            ariaLabel="Scroll back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white transition-colors hover:border-[#ff7a1a] hover:text-[#ff942e]"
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
