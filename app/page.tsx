import Link from "next/link";
import { getProcedures, getCategories } from "@/lib/data";
import { ProcedureCard } from "@/components/ProcedureCard";
import { AppBanner } from "@/components/AppBanner";

/** Home hero: the question box IS the product, not marketing copy. */
function AskBox() {
  return (
    <form action="/chat" method="get" className="w-full max-w-xl">
      <label htmlFor="q" className="sr-only">
        ¿Qué trámite necesitás hacer?
      </label>
      <div className="flex items-center gap-2 rounded-full border-2 border-line bg-surface p-1.5 shadow-sm transition-colors focus-within:border-primary">
        <input
          id="q"
          name="q"
          placeholder="¿Qué trámite necesitás hacer?"
          autoComplete="off"
          className="min-h-11 flex-1 bg-transparent px-4 text-base outline-none placeholder:text-ink-faint"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
        >
          Preguntar
        </button>
      </div>
    </form>
  );
}

const POPULAR_QUESTIONS = [
  "Sacar cédula por primera vez",
  "Renovar licencia de conducir",
  "Obtener NIT",
  "Licencia de funcionamiento en La Paz",
];

export default function HomePage() {
  const procedures = getProcedures();
  const categories = getCategories();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-14 text-center sm:py-20">
          <h1 className="max-w-2xl font-display text-3xl font-bold leading-tight sm:text-5xl">
            Todos los trámites de Bolivia,{" "}
            <span className="text-primary">explicados clarito</span>
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
            Requisitos, pasos y costos — nacionales, departamentales y
            municipales — verificados contra las fuentes oficiales.
          </p>
          <AskBox />
          <div className="flex flex-wrap justify-center gap-2">
            {POPULAR_QUESTIONS.map((q) => (
              <Link
                key={q}
                href={`/chat?q=${encodeURIComponent(q)}`}
                className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink-soft transition-colors hover:border-primary/40 hover:text-primary"
              >
                {q}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Procedures */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-xl font-bold sm:text-2xl">
            Guías de trámites
          </h2>
          <Link
            href="/tramites"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Ver todos →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {procedures.slice(0, 6).map((p) => (
            <ProcedureCard key={p.slug} procedure={p} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c}
              href={`/tramites?categoria=${encodeURIComponent(c)}`}
              className="rounded-full bg-primary-soft px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="mb-6 font-display text-xl font-bold sm:text-2xl">
          Así de simple
        </h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            {
              n: "1",
              t: "Preguntá",
              d: "En tus palabras: «¿qué necesito para sacar mi carnet?»",
            },
            {
              n: "2",
              t: "Decinos tu ciudad",
              d: "Los trámites municipales cambian entre La Paz, Santa Cruz o Cochabamba — te damos los requisitos de TU alcaldía.",
            },
            {
              n: "3",
              t: "Andá una sola vez",
              d: "Checklist completo, costo y oficina. Sin vueltas ni tramitadores.",
            },
          ].map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-base font-bold text-white">
                {s.n}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold">
                {s.t}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {s.d}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <AppBanner />
      </section>
    </>
  );
}
