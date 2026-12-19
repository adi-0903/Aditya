"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MailCheck,
  MailOpen,
  RefreshCw,
  Reply,
  Search,
  Trash2,
} from "lucide-react";
import type { ContactMessage, StorageStatus } from "@/lib/messages-store";
import type { EmailConfigStatus } from "@/lib/email-delivery";
import NotificationInbox from "@/components/NotificationInbox";

interface InboxClientProps {
  initialConfigured: boolean;
  initialAuthenticated: boolean;
}

type FilterMode = "all" | "unread" | "read";

function formatIST(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function InboxClient({
  initialConfigured,
  initialAuthenticated,
}: InboxClientProps) {
  const [configured, setConfigured] = useState(initialConfigured);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);

  const [passphrase, setPassphrase] = useState("");
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [storage, setStorage] = useState<StorageStatus | null>(null);
  const [emailConfig, setEmailConfig] = useState<EmailConfigStatus | null>(
    null
  );
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [filter, setFilter] = useState<FilterMode>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    setLoadingMessages(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/messages", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.status === 503) {
        setConfigured(false);
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as {
        messages?: ContactMessage[];
        storage?: StorageStatus;
        email?: EmailConfigStatus;
        error?: string;
      };
      if (!res.ok) {
        setLoadError(data.error || "Unable to load messages.");
        return;
      }
      const list = data.messages ?? [];
      setMessages(list);
      setStorage(data.storage ?? null);
      setEmailConfig(data.email ?? null);
      setSelectedId((prev) => {
        if (prev && list.some((m) => m.id === prev)) return prev;
        return list[0]?.id ?? null;
      });
    } catch {
      setLoadError("Network error while fetching inbox messages.");
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      void fetchMessages();
    }
  }, [authenticated, fetchMessages]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/messages/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passphrase }),
      });
      const data = (await res.json().catch(() => null)) as {
        error?: string;
        needsSetup?: boolean;
      } | null;

      if (!res.ok) {
        if (data?.needsSetup) setConfigured(false);
        setAuthError(data?.error || "Could not unlock inbox.");
        return;
      }

      setPassphrase("");
      setAuthenticated(true);
    } catch {
      setAuthError("Network error while unlocking inbox.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await fetch("/api/messages/auth", { method: "DELETE" }).catch(() => null);
    setAuthenticated(false);
    setMessages([]);
    setSelectedId(null);
  };

  const toggleRead = async (msg: ContactMessage, nextRead: boolean) => {
    setBusyId(msg.id);
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, read: nextRead } : m))
    );
    try {
      const res = await fetch(`/api/messages/${encodeURIComponent(msg.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: nextRead }),
      });
      if (!res.ok) {
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, read: msg.read } : m))
        );
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, read: msg.read } : m))
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleSelectMessage = (msg: ContactMessage) => {
    setSelectedId(msg.id);
    setCopiedEmail(false);
    if (!msg.read) {
      void toggleRead(msg, true);
    }
  };

  const handleDelete = async (msg: ContactMessage) => {
    setBusyId(msg.id);
    try {
      const res = await fetch(`/api/messages/${encodeURIComponent(msg.id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMessages((prev) => {
          const next = prev.filter((m) => m.id !== msg.id);
          if (selectedId === msg.id) {
            setSelectedId(next[0]?.id ?? null);
          }
          return next;
        });
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleCopySenderEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.read).length,
    [messages]
  );

  const filteredMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return messages.filter((msg) => {
      if (filter === "unread" && msg.read) return false;
      if (filter === "read" && !msg.read) return false;
      if (!q) return true;
      return (
        msg.name.toLowerCase().includes(q) ||
        msg.email.toLowerCase().includes(q) ||
        msg.subject.toLowerCase().includes(q) ||
        msg.message.toLowerCase().includes(q)
      );
    });
  }, [messages, filter, searchQuery]);

  const selectedMessage = useMemo(
    () => messages.find((m) => m.id === selectedId) ?? null,
    [messages, selectedId]
  );

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-bg px-4 py-12 text-fg sm:px-8">
        <div className="mx-auto max-w-md pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-6 rounded-3xl border border-border bg-surface/80 p-7 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/15 text-accent">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>

            <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-fg">
              Portfolio Inbox
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Enter your private inbox passphrase to view and reply to messages
              sent through your contact form.
            </p>

            {!configured && (
              <div className="mt-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
                <p className="font-semibold text-amber-300">
                  Setup required: INBOX_PASSWORD not set
                </p>
                <p className="mt-1">
                  Add <code className="font-mono">INBOX_PASSWORD</code> to{" "}
                  <code className="font-mono">.env.local</code> (local) or
                  Vercel Environment Variables (production), then redeploy or
                  restart the server.
                </p>
              </div>
            )}

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <div className="relative">
                <label
                  htmlFor="inbox-passphrase"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  Passphrase
                </label>
                <input
                  id="inbox-passphrase"
                  type={showPassphrase ? "text" : "password"}
                  required
                  autoFocus
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="Enter inbox passphrase"
                  className="w-full rounded-xl border border-border bg-bg px-4 py-3 pr-11 text-sm text-fg focus:border-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassphrase((v) => !v)}
                  aria-label={
                    showPassphrase ? "Hide passphrase" : "Show passphrase"
                  }
                  className="absolute bottom-2.5 right-3 rounded-lg p-1.5 text-muted hover:text-fg"
                >
                  {showPassphrase ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {authError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading || !passphrase}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg transition hover:brightness-110 disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Unlocking...</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    <span>Unlock Inbox</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg px-4 py-8 text-fg sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
            <div className="mt-2 flex items-center gap-3">
              <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Contact Inbox
              </h1>
              <span className="rounded-full border border-accent/30 bg-accent/15 px-3 py-0.5 font-mono text-xs font-semibold text-accent">
                {unreadCount} unread
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <NotificationInbox />
            <button
              type="button"
              onClick={() => void fetchMessages()}
              disabled={loadingMessages}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-fg transition hover:border-accent disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loadingMessages ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted transition hover:border-red-500/50 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lock</span>
            </button>
          </div>
        </header>

        {/* Delivery & Persistence Health Strip */}
        <section className="mt-5 grid gap-3 sm:grid-cols-2">
          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 text-xs ${
              emailConfig?.configured
                ? "border-emerald-500/30 bg-emerald-500/10"
                : "border-amber-500/35 bg-amber-500/10"
            }`}
          >
            {emailConfig?.configured ? (
              <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            )}
            <div>
              <p className="font-mono font-semibold text-fg">
                {emailConfig?.configured
                  ? `Email Forwarding Active (${emailConfig.provider})`
                  : "Email Forwarding Not Configured"}
              </p>
              <p className="mt-0.5 text-muted">
                {emailConfig?.configured
                  ? `New messages forward to ${emailConfig.recipient}`
                  : `Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY or RESEND_API_KEY to forward emails to ${emailConfig?.recipient ?? "your Gmail"}.`}
              </p>
            </div>
          </div>

          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 text-xs ${
              storage?.persistent
                ? "border-emerald-500/30 bg-emerald-500/10"
                : "border-amber-500/35 bg-amber-500/10"
            }`}
          >
            <Database
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                storage?.persistent ? "text-emerald-400" : "text-amber-400"
              }`}
            />
            <div>
              <p className="font-mono font-semibold text-fg">Inbox Storage</p>
              <p className="mt-0.5 text-muted">
                {storage?.label ?? "Checking storage backend..."}
              </p>
            </div>
          </div>
        </section>

        {loadError && (
          <div
            role="alert"
            className="mt-5 rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {loadError}
          </div>
        )}

        {/* Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            {(
              [
                { key: "all", label: `All (${messages.length})` },
                { key: "unread", label: `Unread (${unreadCount})` },
                {
                  key: "read",
                  label: `Read (${messages.length - unreadCount})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                  filter === tab.key
                    ? "border-accent bg-accent font-semibold text-accent-fg"
                    : "border-border bg-surface text-muted hover:border-accent/50 hover:text-fg"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, topic..."
              className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-xs text-fg placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Inbox Master / Detail Grid */}
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          {/* Message List */}
          <div className="space-y-2.5 lg:col-span-5">
            {loadingMessages && messages.length === 0 ? (
              <div className="flex h-64 items-center justify-center rounded-3xl border border-border bg-surface/60">
                <Loader2 className="h-6 w-6 animate-spin text-accent" />
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="flex h-64 flex-col items-center justify-center rounded-3xl border border-border bg-surface/60 p-6 text-center">
                <Inbox className="h-8 w-8 text-muted" aria-hidden="true" />
                <p className="mt-3 font-display text-base font-semibold text-fg">
                  No messages yet
                </p>
                <p className="mt-1 text-xs text-muted">
                  Messages submitted via your portfolio contact form will appear
                  here.
                </p>
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isSelected = msg.id === selectedId;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => handleSelectMessage(msg)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? "border-accent bg-surface shadow-lg"
                        : "border-border bg-surface/60 hover:border-accent/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {!msg.read && (
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-accent"
                            title="Unread"
                          />
                        )}
                        <p className="truncate text-sm font-semibold text-fg">
                          {msg.name}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-[10px] text-muted">
                        {msg.subject}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-mono text-[11px] text-muted">
                      {msg.email}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-fg/85">
                      {msg.message}
                    </p>
                    <p className="mt-2.5 font-mono text-[10px] text-muted">
                      {formatIST(msg.createdAt)} IST
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Message Detail Reader */}
          <div className="lg:col-span-7">
            {selectedMessage ? (
              <article className="rounded-3xl border border-border bg-surface/80 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-accent/35 bg-accent/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-accent">
                        {selectedMessage.subject}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {formatIST(selectedMessage.createdAt)} IST
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-bold text-fg">
                      {selectedMessage.name}
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="font-mono text-xs text-accent hover:underline"
                      >
                        {selectedMessage.email}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopySenderEmail(selectedMessage.email)
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-[10px] text-muted hover:border-accent hover:text-fg"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Delivery Badge */}
                  <div className="font-mono text-[11px]">
                    {selectedMessage.delivery.status === "delivered" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Emailed via {selectedMessage.delivery.provider}
                      </span>
                    ) : selectedMessage.delivery.status === "failed" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-red-400">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Email failed ({selectedMessage.delivery.provider})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1 text-muted">
                        <Inbox className="h-3.5 w-3.5" />
                        Saved in Inbox
                      </span>
                    )}
                  </div>
                </div>

                {(selectedMessage.phoneOrTelegram ||
                  selectedMessage.company ||
                  selectedMessage.companyUrl ||
                  selectedMessage.budget) && (
                  <div className="mt-5 grid gap-3 rounded-2xl border border-border bg-bg/50 p-4 text-xs sm:grid-cols-2">
                    {selectedMessage.phoneOrTelegram && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Telegram / Phone
                        </p>
                        <p className="mt-0.5 font-medium text-fg">
                          {selectedMessage.phoneOrTelegram}
                        </p>
                      </div>
                    )}
                    {selectedMessage.company && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Company / Role
                        </p>
                        <p className="mt-0.5 font-medium text-fg">
                          {selectedMessage.company}
                        </p>
                      </div>
                    )}
                    {selectedMessage.companyUrl && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Website / URL
                        </p>
                        <p className="mt-0.5 truncate font-medium text-accent">
                          {selectedMessage.companyUrl}
                        </p>
                      </div>
                    )}
                    {selectedMessage.budget && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Scope / Budget
                        </p>
                        <p className="mt-0.5 font-medium text-fg">
                          {selectedMessage.budget}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-6 rounded-2xl border border-border bg-bg/70 p-5">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-fg">
                    {selectedMessage.message}
                  </p>
                </div>

                {selectedMessage.delivery.error && (
                  <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 font-mono text-[11px] text-red-300">
                    Delivery note: {selectedMessage.delivery.error}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${encodeURIComponent(selectedMessage.email)}?subject=${encodeURIComponent(`Re: ${selectedMessage.subject} — Aditya Singhal`)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-fg transition hover:brightness-110"
                    >
                      <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reply via Email</span>
                    </a>

                    <button
                      type="button"
                      disabled={busyId === selectedMessage.id}
                      onClick={() =>
                        void toggleRead(selectedMessage, !selectedMessage.read)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2.5 font-mono text-xs text-fg transition hover:border-accent disabled:opacity-60"
                    >
                      {selectedMessage.read ? (
                        <>
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Mark Unread</span>
                        </>
                      ) : (
                        <>
                          <MailOpen
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Mark Read</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={busyId === selectedMessage.id}
                    onClick={() => void handleDelete(selectedMessage)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-4 py-2.5 font-mono text-xs text-muted transition hover:border-red-500/50 hover:text-red-400 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center rounded-3xl border border-border bg-surface/50 p-8 text-center">
                <Mail className="h-8 w-8 text-muted" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted">
                  Select a message from the list to read its full contents.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
