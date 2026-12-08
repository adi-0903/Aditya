"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, Loader2, X } from "lucide-react";
import { contactData } from "@/data/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { submitContactForm } from "@/lib/submit-contact";

interface HireMeModalProps {
  open: boolean;
  onClose: () => void;
  initialSubject?: string;
  initialMessage?: string;
}

const ENGAGEMENT_OPTIONS = [
  "Full-time / Immediate",
  "Contract / Part-time",
  "Freelance ($1k - $5k)",
  "Product MVP ($5k - $15k+)",
  "Internship / Advisory",
];

export function HireMeModal({
  open,
  onClose,
  initialSubject,
  initialMessage,
}: HireMeModalProps) {
  const reducedMotion = useReducedMotion();
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneOrTelegram, setPhoneOrTelegram] = useState("");
  const [company, setCompany] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const [subject, setSubject] = useState<string>(contactData.subjectChips[0]);
  const [budget, setBudget] = useState<string>(ENGAGEMENT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubject) setSubject(initialSubject);
    if (initialMessage) setMessage(initialMessage);
  }, [initialSubject, initialMessage]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 80);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhoneOrTelegram("");
    setCompany("");
    setCompanyUrl("");
    setSubject(contactData.subjectChips[0]);
    setBudget(ENGAGEMENT_OPTIONS[0]);
    setMessage("");
    setError(null);
    setSent(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work or personal email.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please add a brief note (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactForm({
        name: name.trim(),
        email: email.trim(),
        phoneOrTelegram: phoneOrTelegram.trim() || undefined,
        company: company.trim() || undefined,
        companyUrl: companyUrl.trim() || undefined,
        subject,
        budget,
        message: message.trim(),
        hp_field: honeypot,
      });

      if (!result.ok) {
        setError(
          result.error ||
            "Could not send message. Please retry or email directly."
        );
        return;
      }

      setSent(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hire-modal-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={
              reducedMotion ? undefined : { opacity: 0, y: 26, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? undefined : { opacity: 0, y: 18, scale: 0.97 }
            }
            transition={{
              duration: reducedMotion ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            style={{ colorScheme: "dark" }}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto overflow-x-hidden rounded-2xl border border-white/12 bg-[#08080a] text-[#f5f5f5] shadow-[0_32px_100px_rgba(0,0,0,0.9)] sm:rounded-3xl"
          >
            {/* Subtle distressed surface texture + lime ambient outline curves */}
            <div
              aria-hidden="true"
              className="noise-overlay pointer-events-none absolute inset-0 opacity-45"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 600 500"
              fill="none"
              className="pointer-events-none absolute -right-10 bottom-0 h-full w-3/4 opacity-20"
            >
              <circle
                cx="420"
                cy="250"
                r="175"
                stroke="#c8ff00"
                strokeOpacity="0.28"
                strokeWidth="3"
              />
              <circle
                cx="350"
                cy="330"
                r="130"
                stroke="#c8ff00"
                strokeOpacity="0.18"
                strokeWidth="2.5"
              />
              <circle
                cx="470"
                cy="150"
                r="110"
                stroke="#c8ff00"
                strokeOpacity="0.16"
                strokeWidth="2"
              />
            </svg>

            {/* Close X Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact popup"
              className="absolute right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white/80 backdrop-blur-sm transition hover:border-[#c8ff00]/60 hover:text-[#c8ff00] sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative z-10 grid lg:grid-cols-12">
              {/* LEFT COLUMN: Condensed Bold Header + Minimal Underline Form */}
              <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
                {/* Headline + Tilted Stamp Badge */}
                <div className="relative inline-block pr-4">
                  <h2
                    id="hire-modal-heading"
                    className="font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl"
                  >
                    <span className="block">FILL OUT FORM AND</span>
                    <span className="block">I&apos;LL CONTACT YOU</span>
                  </h2>

                  <span className="mt-2 inline-block -rotate-6 rounded-md border-2 border-[#08080a] bg-[#c8ff00] px-3 py-1 font-display text-[11px] font-black uppercase tracking-wider text-[#08080a] shadow-[0_6px_22px_rgba(200,255,0,0.3)] sm:absolute sm:-bottom-2 sm:-right-8 sm:mt-0 sm:text-xs">
                    OPEN TO WORK
                  </span>
                </div>

                {sent ? (
                  <div className="mt-10 rounded-2xl border border-[#c8ff00]/30 bg-white/[0.03] p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c8ff00]/15 text-[#c8ff00]">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-white">
                      Message sent to inbox
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      Thanks, <span className="font-semibold text-white">{name}</span>. Your{" "}
                      <span className="text-[#c8ff00]">{subject}</span> inquiry is
                      saved and forwarded—expect a reply within 24 hours.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-full border border-white/20 px-5 py-2.5 font-mono text-xs text-white transition hover:border-[#c8ff00] hover:text-[#c8ff00]"
                      >
                        Send another
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetForm();
                          onClose();
                        }}
                        className="rounded-full bg-[#c8ff00] px-6 py-2.5 font-display text-xs font-black uppercase tracking-wider text-[#08080a] transition hover:brightness-110"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8 space-y-5 sm:mt-9"
                  >
                    {/* Honeypot */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                    >
                      <label htmlFor="hire-hp-field">Leave blank</label>
                      <input
                        id="hire-hp-field"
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

                    {/* Full name */}
                    <div>
                      <input
                        ref={nameInputRef}
                        type="text"
                        name="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name *"
                        aria-label="Full name"
                        className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                      />
                    </div>

                    {/* Work email | Telegram / WhatsApp */}
                    <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                      <input
                        type="email"
                        name="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work email *"
                        aria-label="Work email"
                        className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                      />
                      <input
                        type="text"
                        name="phoneOrTelegram"
                        value={phoneOrTelegram}
                        onChange={(e) => setPhoneOrTelegram(e.target.value)}
                        placeholder="Telegram / WhatsApp"
                        aria-label="Telegram or WhatsApp"
                        className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                      />
                    </div>

                    {/* Company name */}
                    <div>
                      <input
                        type="text"
                        name="company"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company / Role"
                        aria-label="Company or role"
                        className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                      />
                    </div>

                    {/* Website / company URL */}
                    <div>
                      <input
                        type="url"
                        name="companyUrl"
                        value={companyUrl}
                        onChange={(e) => setCompanyUrl(e.target.value)}
                        placeholder="Website / LinkedIn URL"
                        aria-label="Website or LinkedIn URL"
                        className="w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#08080a] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]"
                      />
                    </div>

                    {/* Two Selects: Inquiry Type & Scope */}
                    <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                      <div className="relative">
                        <select
                          aria-label="Inquiry topic"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full appearance-none border-b border-white/25 bg-transparent py-2.5 pr-7 text-sm text-white transition-colors focus:border-[#c8ff00] focus:outline-none"
                        >
                          {contactData.subjectChips.map((chip) => (
                            <option
                              key={chip}
                              value={chip}
                              className="bg-[#0e0e12] text-white"
                            >
                              {chip}
                            </option>
                          ))}
                          <option
                            value="AI / MVP Build"
                            className="bg-[#0e0e12] text-white"
                          >
                            AI / MVP Build
                          </option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="relative">
                        <select
                          aria-label="Engagement or budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full appearance-none border-b border-white/25 bg-transparent py-2.5 pr-7 text-sm text-white transition-colors focus:border-[#c8ff00] focus:outline-none"
                        >
                          {ENGAGEMENT_OPTIONS.map((opt) => (
                            <option
                              key={opt}
                              value={opt}
                              className="bg-[#0e0e12] text-white"
                            >
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* Message underline textarea */}
                    <div>
                      <textarea
                        name="message"
                        rows={2}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Project or role details *"
                        aria-label="Project or role details"
                        className="w-full resize-none border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-[#c8ff00] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs text-red-300"
                      >
                        {error}
                      </p>
                    )}

                    {/* Textured Paint-Brush SEND Button + Helper Note */}
                    <div className="flex flex-wrap items-center gap-5 pt-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group relative inline-flex min-w-[175px] items-center justify-center px-10 py-3.5 font-display text-base font-black uppercase tracking-wider text-[#08080a] transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-65"
                      >
                        {/* Organic neon-lime brush stroke backdrop */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 220 64"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_10px_28px_rgba(200,255,0,0.28)]"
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
                          {submitting ? (
                            <>
                              <Loader2
                                className="h-4 w-4 animate-spin"
                                aria-hidden="true"
                              />
                              <span>SENDING...</span>
                            </>
                          ) : (
                            <span>SEND</span>
                          )}
                        </span>
                      </button>

                      <p className="text-[11px] leading-snug text-white/50">
                        Direct to Aditya&apos;s inbox &amp; Gmail.
                        <br />
                        Guaranteed reply within 24 hours.
                      </p>
                    </div>
                  </form>
                )}
              </div>

              {/* RIGHT COLUMN: 3D Fuzzy Mascot Character Peeking In */}
              <div className="relative hidden overflow-hidden bg-[#08080a] lg:col-span-5 lg:block">
                <div className="relative h-full min-h-[540px] w-full">
                  <Image
                    src="/images/contact-mascot.jpg"
                    alt="3D studio mascot character"
                    fill
                    sizes="(min-width: 1024px) 420px, 0px"
                    className="translate-x-8 scale-105 object-cover object-top"
                    priority
                  />
                  {/* Soft vignette fade so the mascot blends seamlessly into the dark card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/20 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08080a] to-transparent"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
