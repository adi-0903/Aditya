"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";
import { contactData, siteConfig } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { submitContactForm } from "@/lib/submit-contact";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitText } from "@/components/ui/SplitText";

type FormPhase = "idle" | "submitting" | "folding" | "flying" | "sent" | "error";

const CONFETTI_PARTICLES = [
  { x: -82, y: -64, rotate: -35, color: "bg-accent" },
  { x: 84, y: -60, rotate: 42, color: "bg-amber-400" },
  { x: -102, y: -14, rotate: -65, color: "bg-emerald-400" },
  { x: 104, y: -18, rotate: 55, color: "bg-sky-400" },
  { x: -48, y: -92, rotate: 24, color: "bg-pink-400" },
  { x: 52, y: -90, rotate: -28, color: "bg-accent" },
  { x: -68, y: 50, rotate: 48, color: "bg-amber-400" },
  { x: 70, y: 48, rotate: -48, color: "bg-emerald-400" },
];

export function Contact() {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const [istTime, setIstTime] = useState<string>("--:-- IST");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [phase, setPhase] = useState<FormPhase>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneOrTelegram, setPhoneOrTelegram] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState<string>(contactData.subjectChips[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);

  // Live IST Clock
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Listen for pre-fill events from NDA Vault "Request Private Reel" buttons
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{
        subject?: string;
        message?: string;
      }>;
      if (customEvent.detail?.subject) {
        setSubject(customEvent.detail.subject);
      }
      if (customEvent.detail?.message) {
        setMessage(customEvent.detail.message);
      }
      setPhase("idle");
      setFieldErrors({});
      setServerError(null);
    };

    window.addEventListener("portfolio:prefill-contact", handlePrefill);
    return () =>
      window.removeEventListener("portfolio:prefill-contact", handlePrefill);
  }, []);

  // Auto-reset form a few seconds after "Message sent successfully"
  useEffect(() => {
    if (phase !== "sent") return;
    const resetTimer = window.setTimeout(() => {
      setName("");
      setEmail("");
      setPhoneOrTelegram("");
      setCompany("");
      setMessage("");
      setSubject(contactData.subjectChips[0]);
      setFieldErrors({});
      setServerError(null);
      setPhase("idle");
    }, 5200);
    return () => window.clearTimeout(resetTimer);
  }, [phase]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current || !spotlightRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spotlightRef.current.style.background = `radial-gradient(420px circle at ${x.toFixed(
      1
    )}% ${y.toFixed(1)}%, rgba(200, 255, 0, 0.08), transparent 70%)`;
    spotlightRef.current.style.opacity = "1";
  };

  const validateFields = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid work or personal email.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please add a short note (at least 10 characters).";
    }
    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const dispatchMessage = async () => {
    if (!validateFields()) return;

    setServerError(null);
    setPhase("submitting");

    const result = await submitContactForm({
      name: name.trim(),
      email: email.trim(),
      phoneOrTelegram: phoneOrTelegram.trim() || undefined,
      company: company.trim() || undefined,
      subject,
      message: message.trim(),
      hp_field: honeypot,
    });

    if (!result.ok) {
      setServerError(
        result.error || "Message delivery failed. Please retry or email directly."
      );
      setPhase("error");
      return;
    }

    if (reducedMotion) {
      setPhase("sent");
      return;
    }

    // Envelope fold -> Paper plane flight -> Confirmation
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPhase("folding");
    timersRef.current.push(
      window.setTimeout(() => setPhase("flying"), 720),
      window.setTimeout(() => setPhase("sent"), 1800)
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await dispatchMessage();
  };

  const rowIcon = (label: string) => {
    if (label === "GitHub") return <Github className="h-4 w-4" aria-hidden="true" />;
    if (label === "LinkedIn")
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    return <Mail className="h-4 w-4" aria-hidden="true" />;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-border py-20 sm:py-28"
    >
      {/* Ambient Radial Mesh Glow (zero-cost radial gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,92,40,0.14)_0%,transparent_70%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Editorial Header + Quick Copy Bar */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {contactData.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-4 max-w-4xl font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.03] tracking-tight text-fg"
            >
              {contactData.headlineParts.map((part, idx) => (
                <span
                  key={idx}
                  className={part.accent ? "animated-gradient-text" : ""}
                >
                  <SplitText text={part.text} delay={idx * 0.05} />
                </span>
              ))}
            </h2>
          </div>

          {/* One-Click Email Pill Bar */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-4 py-2.5 font-mono text-xs text-fg backdrop-blur-md transition-colors hover:border-accent"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{siteConfig.email}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-bg px-2 py-0.5 text-[10px] text-accent">
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT COLUMN: Concierge Availability + Channels + What Happens Next */}
          <div className="space-y-5 lg:col-span-5">
            <p className="text-base leading-relaxed text-muted">
              {contactData.warmCopy}
            </p>

            {/* Availability & Live IST Clock Bento Card */}
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/75 p-5 sm:p-6">
              <div
                aria-hidden="true"
                className="bg-dot-grid pointer-events-none absolute inset-0 text-fg/15"
              />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      {contactData.availability.status}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{contactData.availability.responseTime}</span>
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Local Time ({contactData.availability.timezoneLabel})
                    </p>
                    <p className="mt-1 font-mono text-base sm:text-lg font-semibold tabular-nums text-fg">
                      {istTime}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Location &amp; Mobility
                    </p>
                    <p className="mt-1 text-xs font-medium text-fg">
                      {contactData.availability.locationBadge}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Magnetic Contact Rows */}
            <div className="space-y-2.5">
              {siteConfig.socialLinks.map((link) => {
                const isEmail = link.label === "Email";
                return (
                  <div key={link.label} className="flex items-center gap-2">
                    <div className="flex-1">
                      <MagneticButton
                        href={link.href}
                        target={
                          link.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          link.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group flex w-full items-center justify-between rounded-2xl border border-border bg-surface/70 px-4 py-3.5 text-left transition-colors hover:border-accent"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-accent transition-colors group-hover:border-accent/50 group-hover:bg-accent/15">
                            {rowIcon(link.label)}
                          </span>
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                              {link.label}
                            </p>
                            <p className="text-sm font-semibold text-fg transition-colors group-hover:text-accent">
                              {link.handle}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight
                          className="h-4 w-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </MagneticButton>
                    </div>

                    {isEmail && (
                      <MagneticButton
                        onClick={handleCopyEmail}
                        ariaLabel="Copy email address to clipboard"
                        className="flex h-[66px] w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface/70 text-fg transition-colors hover:border-accent hover:text-accent"
                      >
                        {copiedEmail ? (
                          <Check
                            className="h-4 w-4 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </MagneticButton>
                    )}
                  </div>
                );
              })}

              {/* Direct Phone Row */}
              <MagneticButton
                href={`tel:${siteConfig.phone}`}
                className="group flex w-full items-center justify-between rounded-2xl border border-border bg-surface/70 px-4 py-3.5 text-left transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-accent transition-colors group-hover:border-accent/50 group-hover:bg-accent/15">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Direct Phone / WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-fg transition-colors group-hover:text-accent">
                      {siteConfig.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden="true"
                />
              </MagneticButton>
            </div>

            {/* "What Happens Next" 3-Step Strip + Resume CTA */}
            <div className="rounded-3xl border border-border bg-surface/50 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                What happens next
              </p>
              <div className="mt-3.5 space-y-3">
                {contactData.nextSteps.map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-[11px] font-bold text-accent">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-fg">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-muted">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <MagneticButton
                  href={siteConfig.resumePath}
                  target={
                    siteConfig.resumePath.startsWith("http") ? "_blank" : undefined
                  }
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
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-bg px-5 py-3 text-xs font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <Download
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>View / Download Resume (PDF)</span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Image-2 Inspired Studio Dispatch Card */}
          <div className="lg:col-span-7">
            <div
              ref={cardRef}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={() => {
                if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
              }}
              style={{ colorScheme: "dark" }}
              className="relative min-h-[560px] overflow-hidden rounded-3xl border border-white/12 bg-[#08080a] text-[#f5f5f5] shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
            >
              {/* Subtle noise & faint lime outline curves */}
              <div
                aria-hidden="true"
                className="noise-overlay pointer-events-none absolute inset-0 opacity-40"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 600 500"
                fill="none"
                className="pointer-events-none absolute -right-12 bottom-0 h-full w-3/4 opacity-20"
              >
                <circle
                  cx="430"
                  cy="270"
                  r="175"
                  stroke="#c8ff00"
                  strokeOpacity="0.22"
                  strokeWidth="2.5"
                />
                <circle
                  cx="360"
                  cy="350"
                  r="125"
                  stroke="#c8ff00"
                  strokeOpacity="0.16"
                  strokeWidth="2"
                />
              </svg>

              {/* Cursor-Tracking Spotlight Glow */}
              <div
                ref={spotlightRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              />

              {/* Studio Dispatch Chrome Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0d0d10]/85 px-6 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-3.5 w-3.5 text-[#c8ff00]" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                    Dispatch Brief // {siteConfig.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("portfolio:open-hire-modal", {
                          detail: { subject, message },
                        })
                      )
                    }
                    className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/75 transition hover:border-[#c8ff00]/60 hover:text-[#c8ff00]"
                  >
                    Pop-up View
                  </button>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121216] px-2.5 py-0.5 font-mono text-[10px] text-white/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00]" />
                    Direct to Inbox
                  </span>
                </div>
              </div>

              <div className="relative z-10 p-6 sm:p-9">
                <AnimatePresence mode="wait">
                  {(phase === "idle" || phase === "submitting") && (
                    <motion.form
                      key="contact-form"
                      onSubmit={handleSubmit}
                      initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : {
                              scaleY: 0.42,
                              scaleX: 0.85,
                              opacity: 0,
                              transition: {
                                duration: 0.4,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            }
                      }
                      className="space-y-6"
                      noValidate
                    >
                      {/* Honeypot field against spam bots */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                      >
                        <label htmlFor="contact-hp-field">Leave this blank</label>
                        <input
                          id="contact-hp-field"
                          name="hp_field"
                          type="text"
                          tabIndex={-1}
                          autoComplete="new-password"
                          data-lpignore="true"
                          data-1p-ignore="true"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                        />
                      </div>

                      {/* Bold Headline + Tilted Stamp */}
                      <div className="relative flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display text-2xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-3xl">
                          Fill out form &amp; I&apos;ll contact you
                        </h3>
                        <span className="-rotate-6 rounded-md bg-[#c8ff00] px-2.5 py-1 font-display text-[10px] font-black uppercase tracking-wider text-[#08080a] shadow-[0_6px_20px_rgba(200,255,0,0.25)]">
                          OPEN TO WORK
                        </span>
                      </div>

                      {/* 1-Click Quick-Starter Prompts */}
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/55">
                            <Sparkles
                              className="h-3 w-3 text-[#c8ff00]"
                              aria-hidden="true"
                            />
                            <span>Quick Fill Starters</span>
                          </span>
                          <span className="font-mono text-[10px] text-white/40">
                            Optional
                          </span>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {contactData.quickTemplates.map((tpl) => (
                            <button
                              key={tpl.label}
                              type="button"
                              onClick={() => {
                                setSubject(tpl.subject);
                                setMessage(tpl.message);
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  message: undefined,
                                }));
                              }}
                              className="rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-white/70 transition-colors hover:border-[#c8ff00]/60 hover:text-white"
                            >
                              + {tpl.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Topic Chips */}
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-white/55">
                          Topic
                        </span>
                        <div
                          role="radiogroup"
                          aria-label="Message topic"
                          className="mt-2.5 flex flex-wrap gap-2"
                        >
                          {contactData.subjectChips.map((chip) => {
                            const selected = subject === chip;
                            return (
                              <button
                                key={chip}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => setSubject(chip)}
                                className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                                  selected
                                    ? "border-[#c8ff00] bg-[#c8ff00] text-[#08080a] font-bold shadow-sm"
                                    : "border-white/15 bg-white/[0.03] text-white/70 hover:border-[#c8ff00]/50 hover:text-white"
                                }`}
                              >
                                {chip}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Minimal Underline Inputs (matches Image 2, zero white boxes) */}
                      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                        <div>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (fieldErrors.name) {
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  name: undefined,
                                }));
                              }
                            }}
                            placeholder="Full name *"
                            aria-label="Full name"
                            aria-invalid={Boolean(fieldErrors.name)}
                            aria-describedby={
                              fieldErrors.name ? "name-error" : undefined
                            }
                            className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                          />
                          {fieldErrors.name && (
                            <p
                              id="name-error"
                              role="alert"
                              className="mt-1.5 font-mono text-[11px] text-red-400"
                            >
                              {fieldErrors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (fieldErrors.email) {
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  email: undefined,
                                }));
                              }
                            }}
                            placeholder="Work email *"
                            aria-label="Work email"
                            aria-invalid={Boolean(fieldErrors.email)}
                            aria-describedby={
                              fieldErrors.email ? "email-error" : undefined
                            }
                            className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                          />
                          {fieldErrors.email && (
                            <p
                              id="email-error"
                              role="alert"
                              className="mt-1.5 font-mono text-[11px] text-red-400"
                            >
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                        <input
                          id="contact-telegram"
                          name="phoneOrTelegram"
                          type="text"
                          value={phoneOrTelegram}
                          onChange={(e) => setPhoneOrTelegram(e.target.value)}
                          placeholder="Telegram / WhatsApp"
                          aria-label="Telegram or WhatsApp"
                          className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                        />
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company / Role"
                          aria-label="Company or role"
                          className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                        />
                      </div>

                      {/* Message Underline Textarea + Character Counter */}
                      <div className="relative">
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (fieldErrors.message) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                message: undefined,
                              }));
                            }
                          }}
                          placeholder="Project or role details *"
                          aria-label="Project or role details"
                          aria-invalid={Boolean(fieldErrors.message)}
                          aria-describedby={
                            fieldErrors.message ? "message-error" : undefined
                          }
                          className="w-full resize-none border-b border-white/25 bg-transparent pb-6 pt-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none"
                        />
                        <span className="pointer-events-none absolute bottom-2 right-0 font-mono text-[10px] text-white/45">
                          {message.trim().length} chars
                        </span>
                        {fieldErrors.message && (
                          <p
                            id="message-error"
                            role="alert"
                            className="mt-1.5 font-mono text-[11px] text-red-400"
                          >
                            {fieldErrors.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <button
                          type="submit"
                          disabled={phase === "submitting"}
                          className="group relative inline-flex min-w-[175px] items-center justify-center px-9 py-3.5 font-display text-sm font-black uppercase tracking-wider text-[#08080a] transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-65"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 220 64"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_10px_24px_rgba(200,255,0,0.24)]"
                          >
                            <path
                              d="M12 10 C42 4, 178 4, 206 10 C216 14, 217 48, 208 54 C176 60, 44 60, 14 54 C3 48, 4 16, 12 10 Z"
                              fill="#c8ff00"
                            />
                            <path
                              d="M6 22 C1 28, 3 40, 8 46 M212 18 C218 26, 217 38, 211 45"
                              stroke="#c8ff00"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                            />
                          </svg>
                          <span className="relative z-10 inline-flex items-center gap-2">
                            {phase === "submitting" ? (
                              <>
                                <Loader2
                                  className="h-4 w-4 animate-spin"
                                  aria-hidden="true"
                                />
                                <span>SENDING...</span>
                              </>
                            ) : (
                              <>
                                <span>SEND</span>
                                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                              </>
                            )}
                          </span>
                        </button>

                        <span className="font-mono text-[11px] text-white/55">
                          Topic: <strong className="text-white">{subject}</strong>
                        </span>
                      </div>
                    </motion.form>
                  )}

                  {phase === "folding" && (
                    <motion.div
                      key="envelope-fold"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.78 }}
                      transition={{ duration: 0.35 }}
                      className="flex h-[450px] flex-col items-center justify-center text-center"
                    >
                      <svg
                        viewBox="0 0 200 130"
                        className="h-32 w-48 text-[#c8ff00]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="14"
                          y="20"
                          width="172"
                          height="96"
                          rx="12"
                          fill="#08080a"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        />
                        <motion.path
                          d="M16 24L100 78L184 24"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45 }}
                        />
                        {/* Editorial Seal Stamp */}
                        <motion.circle
                          cx="100"
                          cy="76"
                          r="14"
                          fill="currentColor"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.32, duration: 0.25 }}
                        />
                      </svg>
                      <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-white/60">
                        Sealing dispatch brief...
                      </p>
                    </motion.div>
                  )}

                  {phase === "flying" && (
                    <motion.div
                      key="paper-plane"
                      className="relative flex h-[450px] flex-col items-center justify-center overflow-hidden text-center"
                    >
                      {/* Dotted Flight Arc */}
                      <svg
                        viewBox="0 0 420 220"
                        className="pointer-events-none absolute inset-0 h-full w-full text-[#c8ff00]/35"
                        fill="none"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M40 180 Q 190 120 380 28"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.85, ease: "easeOut" }}
                        />
                      </svg>

                      <motion.div
                        initial={{
                          x: -60,
                          y: 45,
                          scale: 0.85,
                          rotate: -8,
                          opacity: 1,
                        }}
                        animate={{
                          x: [-60, 40, 240],
                          y: [45, -20, -170],
                          scale: [0.9, 1.15, 0.35],
                          rotate: [-8, -18, -28],
                          opacity: [1, 1, 0],
                        }}
                        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 will-change-transform"
                      >
                        <svg
                          viewBox="0 0 120 120"
                          className="h-24 w-24 text-[#c8ff00]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M14 58L106 16L74 104L56 68L14 58Z"
                            fill="currentColor"
                            fillOpacity="0.2"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M106 16L56 68"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </motion.div>
                      <p className="relative z-10 mt-4 font-mono text-xs uppercase tracking-[0.22em] text-[#c8ff00]">
                        Dispatched in flight...
                      </p>
                    </motion.div>
                  )}

                  {phase === "sent" && (
                    <motion.div
                      key="sent-success"
                      initial={
                        reducedMotion ? undefined : { opacity: 0, scale: 0.96 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      role="status"
                      aria-live="polite"
                      className="relative flex h-[450px] flex-col items-center justify-center text-center"
                    >
                      {!reducedMotion &&
                        CONFETTI_PARTICLES.map((p, idx) => (
                          <motion.span
                            key={idx}
                            aria-hidden="true"
                            initial={{
                              x: 0,
                              y: 0,
                              scale: 0,
                              opacity: 1,
                              rotate: 0,
                            }}
                            animate={{
                              x: p.x,
                              y: p.y,
                              scale: [0, 1.25, 0.9],
                              opacity: [1, 1, 0],
                              rotate: p.rotate,
                            }}
                            transition={{ duration: 0.95, ease: "easeOut" }}
                            className={`pointer-events-none absolute h-2.5 w-2.5 rounded-sm ${p.color}`}
                          />
                        ))}

                      <motion.div
                        initial={reducedMotion ? undefined : { scale: 0.6 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 280,
                          damping: 18,
                        }}
                        className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                      >
                        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                      </motion.div>

                      <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-white">
                        Message sent successfully
                      </h3>
                      <p className="mt-2 max-w-md text-sm text-white/65">
                        Thanks, {name || "friend"}. Your{" "}
                        <span className="font-medium text-white">{subject}</span>{" "}
                        brief is in my inbox—expect a reply within 24 hours.
                      </p>
                      <p className="mt-5 font-mono text-[11px] text-white/50">
                        Resetting dispatch brief automatically...
                      </p>
                    </motion.div>
                  )}

                  {phase === "error" && (
                    <motion.div
                      key="error-state"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="alert"
                      className="flex h-[450px] flex-col items-center justify-center text-center"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-red-500/40 bg-red-500/15 text-red-400">
                        <AlertCircle className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-bold text-white">
                        Couldn&apos;t deliver brief
                      </h3>
                      <p className="mt-2 max-w-md text-sm text-white/65">
                        {serverError}
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={dispatchMessage}
                          className="inline-flex items-center gap-2 rounded-full bg-[#c8ff00] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#08080a]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Retry Dispatch</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhase("idle")}
                          className="rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-xs text-white hover:border-[#c8ff00]"
                        >
                          Edit Message
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
