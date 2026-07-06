import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-bold">
              Yati<span className="text-primary">Bot</span>
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              &ldquo;Yati&rdquo; viene de <em>Yatiri</em> — aymara para
              &ldquo;el que sabe&rdquo;. Trámites nacionales, departamentales y
              municipales de Bolivia en un solo lugar.
            </p>
          </div>
          <nav className="flex flex-col gap-2 text-sm" aria-label="Enlaces">
            <Link href="/tramites" className="text-ink-soft hover:text-primary">
              Todos los trámites
            </Link>
            <Link href="/chat" className="text-ink-soft hover:text-primary">
              Preguntale a Yati
            </Link>
          </nav>
        </div>
        <p className="mt-8 border-t border-line pt-4 text-xs leading-5 text-ink-faint">
          La información publicada es referencial y se verifica periódicamente
          contra las fuentes oficiales de cada institución. Ante cualquier
          discrepancia, la información de la institución es la válida. YatiBot
          no es una entidad gubernamental ni cobra por trámites.
        </p>
        <p className="mt-2 text-xs text-ink-faint">
          © {new Date().getFullYear()} {SITE.name} · Hecho en Bolivia 🇧🇴
        </p>
      </div>
    </footer>
  );
}
