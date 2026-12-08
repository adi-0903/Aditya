"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "link" | "project" | "art";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!isFinePointer) return;

    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!ring || !labelEl) return;

    let posX = -100;
    let posY = -100;
    let targetX = -100;
    let targetY = -100;
    let currentScale = 1;
    let targetScale = 1;
    let rafId = 0;
    let active = false;
    let currentMode: CursorMode = "default";

    const applyMode = (nextMode: CursorMode) => {
      if (nextMode === currentMode) return;
      currentMode = nextMode;

      const isPill = nextMode === "project" || nextMode === "art";
      if (isPill) {
        targetScale = 1;
        ring.style.width = "104px";
        ring.style.height = "34px";
        ring.style.backgroundColor = "var(--accent)";
        ring.style.borderColor = "var(--accent)";
        ring.style.color = "var(--accent-fg)";
        labelEl.textContent = nextMode === "project" ? "CASE STUDY" : "INSPECT";
        labelEl.style.opacity = "1";
      } else if (nextMode === "link") {
        targetScale = 1.45;
        ring.style.width = "28px";
        ring.style.height = "28px";
        ring.style.backgroundColor = "rgba(255, 122, 26, 0.14)";
        ring.style.borderColor = "var(--accent)";
        labelEl.textContent = "";
        labelEl.style.opacity = "0";
      } else {
        targetScale = 1;
        ring.style.width = "26px";
        ring.style.height = "26px";
        ring.style.backgroundColor = "transparent";
        ring.style.borderColor = "rgba(255, 140, 36, 0.55)";
        labelEl.textContent = "";
        labelEl.style.opacity = "0";
      }
    };

    const tick = () => {
      const dx = targetX - posX;
      const dy = targetY - posY;
      const ds = targetScale - currentScale;

      posX += dx * 0.36;
      posY += dy * 0.36;
      currentScale += ds * 0.3;

      ring.style.transform = `translate3d(${posX.toFixed(1)}px, ${posY.toFixed(
        1
      )}px, 0) translate3d(-50%, -50%, 0) scale(${currentScale.toFixed(3)})`;

      if (
        Math.abs(dx) > 0.25 ||
        Math.abs(dy) > 0.25 ||
        Math.abs(ds) > 0.005
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        posX = targetX;
        posY = targetY;
        ring.style.opacity = "1";
      }
      scheduleTick();
    };

    const onPointerLeave = () => {
      active = false;
      ring.style.opacity = "0";
    };

    const onMouseOver = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;

      const cursorTrigger = targetEl.closest<HTMLElement>("[data-cursor]");
      if (cursorTrigger) {
        const nextMode = (cursorTrigger.dataset.cursor as CursorMode) || "link";
        applyMode(nextMode);
        scheduleTick();
        return;
      }

      if (targetEl.closest("a, button, input, textarea, select, [role='button']")) {
        applyMode("link");
      } else {
        applyMode("default");
      }
      scheduleTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("mouseover", onMouseOver);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      style={{
        width: "26px",
        height: "26px",
        opacity: 0,
        borderColor: "rgba(255, 140, 36, 0.55)",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden items-center justify-center rounded-full border transition-[opacity,background-color,border-color] duration-150 will-change-transform md:flex"
    >
      <span
        ref={labelRef}
        style={{ opacity: 0 }}
        className="font-mono text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap transition-opacity duration-150"
      />
    </div>
  );
}
