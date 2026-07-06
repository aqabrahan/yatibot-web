import Link from "next/link";

/** Stepped-diamond glyph (chakana-inspired) — the brand mark. */
function YatiMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9 2h6v3h3v3h4v8h-4v3h-3v3H9v-3H6v-3H2V8h4V5h3V2zm2 7v6h2V9h-2z" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg font-bold text-ink"
        >
          <YatiMark className="h-6 w-6 text-accent" />
          Yati<span className="text-primary">Bot</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          <Link
            href="/tramites"
            className="rounded-full px-3 py-2 text-ink-soft transition-colors hover:bg-primary-soft hover:text-primary"
          >
            Trámites
          </Link>
          <Link
            href="/chat"
            className="rounded-full bg-primary px-4 py-2 text-white transition-colors hover:bg-primary-strong"
          >
            Preguntar
          </Link>
        </nav>
      </div>
      <div className="aguayo-stripe" aria-hidden="true" />
    </header>
  );
}
