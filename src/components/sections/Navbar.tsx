"use client";

import React, { useState } from "react";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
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
];

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAnchor = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href);
  };

  const handleOpenHireModal = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-hire-modal"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8"
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, "#top")}
          className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-fg"
          aria-label="Aditya Singhal — Back to top"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-xs font-mono text-accent">
            AS
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7 text-sm text-muted">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className="link-underline py-1 transition-colors hover:text-fg"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Persistent Recruiter Actions + Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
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
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
            aria-label="Open Resume PDF"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/80 text-fg transition-colors hover:border-accent/60 hover:text-accent"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={handleOpenHireModal}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-fg transition-transform hover:brightness-110"
          >
            <span>Hire me</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-fg lg:hidden"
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
            className="overflow-hidden border-t border-border bg-bg/95 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-fg transition-colors hover:bg-surface"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleOpenHireModal}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-fg"
              >
                <span>Hire me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
