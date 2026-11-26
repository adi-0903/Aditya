"use client";

import React from "react";
import { Preloader } from "@/components/ui/Preloader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { AiStudio } from "@/components/sections/AiStudio";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export function PortfolioShell() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-fg"
      >
        Skip to main content
      </a>

      <div className="relative min-h-screen bg-editorial-mesh">
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-30 opacity-60 mix-blend-overlay"
        />

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <AiStudio />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
