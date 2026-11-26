"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "link" | "project" | "art";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
    };

    const onPointerLeave = () => setVisible(false);

    const onMouseOver = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;
      const cursorTrigger = targetEl.closest<HTMLElement>("[data-cursor]");
      if (cursorTrigger) {
        const nextMode = cursorTrigger.dataset.cursor as CursorMode;
        setMode(nextMode || "link");
        return;
      }
      if (targetEl.closest("a, button, input, textarea, [role='button']")) {
        setMode("link");
        return;
      }
      setMode("default");
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate3d(-50%, -50%, 0)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("mouseover", onMouseOver);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("mouseover", onMouseOver);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled || reducedMotion) return null;

  const isPill = mode === "project" || mode === "art";
  const label = mode === "project" ? "CASE STUDY" : mode === "art" ? "INSPECT" : "";

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,opacity,border-color] duration-200 ease-out will-change-transform ${
        visible ? "opacity-100" : "opacity-0"
      } ${
        isPill
          ? "h-9 px-4 bg-accent text-accent-fg shadow-lg"
          : mode === "link"
          ? "h-10 w-10 border border-accent bg-accent/15 backdrop-blur-[2px]"
          : "h-4 w-4 border border-fg/60 bg-fg/20"
      }`}
    >
      {isPill && (
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
}
