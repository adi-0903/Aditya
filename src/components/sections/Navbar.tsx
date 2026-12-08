"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "AI Studio", href: "#ai-studio" },
  { label: "Capabilities", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveHref("#about");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleAnchor = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveHref(href);
    scrollTo(href);
  };

  const handleOpenHireModal = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-hire-modal"));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-white transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#050507]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8"
      >
        {/* Brand: Custom Metallic AS Logo | Aditya Singhal */}
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, "#top")}
          className="flex items-center gap-4 text-white sm:gap-5"
          aria-label="Aditya Singhal — Back to top"
        >
          <Image
            src="/images/as-logo.png"
            alt="AS"
            width={275}
            height={150}
            priority
            className="h-8 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,122,26,0.35)] sm:h-9"
          />
          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-white/20 sm:inline-block"
          />
          <span className="hidden text-[15px] font-normal tracking-wide text-white/90 sm:inline">
            {siteConfig.name}
          </span>
        </a>

        {/* Center Nav Links with Glowing Orange Dot Indicator */}
        <ul className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-white/55">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href} className="relative py-1">
                <a
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className={`transition-colors hover:text-white ${
                    isActive ? "font-semibold text-white" : ""
                  }`}
                >
                  {item.label}
                </a>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#ff7a1a] shadow-[0_0_10px_#ff7a1a]"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Circular Sun Toggle + Left-Dark-to-Right-Orange Hire Me Pill */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/30 text-[#f3cfa0] backdrop-blur-md transition-colors hover:border-[#ff7a1a]/60 hover:text-[#ffdca8]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={handleOpenHireModal}
            className="hidden h-11 items-center gap-2 rounded-full border border-[#ff7a1a]/65 px-6 text-[13px] font-medium text-white shadow-[0_0_24px_rgba(255,107,0,0.22)] transition-all hover:border-[#ff942e] hover:shadow-[0_0_30px_rgba(255,107,0,0.45)] sm:inline-flex [background:linear-gradient(95deg,rgba(12,9,7,0.92)_0%,rgba(28,15,7,0.9)_38%,rgba(215,84,0,0.92)_76%,#ff7300_100%)]"
          >
            <span>Hire Me</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#060608]/95 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-white/85 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleOpenHireModal}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#ff7a1a]/65 px-5 py-3 text-sm font-semibold text-white [background:linear-gradient(95deg,rgba(12,9,7,0.92)_0%,rgba(28,15,7,0.9)_38%,rgba(215,84,0,0.92)_76%,#ff7300_100%)]"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
