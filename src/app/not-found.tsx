import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center text-fg">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
        404 — PAGE NOT FOUND
      </p>
      <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-tight">
        Route not found.
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-muted">
        The page you requested does not exist. Return to the main portfolio to
        explore case studies and experience.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg transition-transform hover:brightness-110"
      >
        Back to Portfolio
      </Link>
    </main>
  );
}

