import type { Metadata } from "next";
import Link from "next/link";
import { getProcedures, getCategories } from "@/lib/data";
import { ProcedureCard } from "@/components/ProcedureCard";

export const metadata: Metadata = {
  title: "Guías de trámites bolivianos",
  description:
    "Requisitos, pasos y costos de los trámites más buscados de Bolivia: cédula de identidad, NIT, licencia de conducir, licencia de funcionamiento y más.",
  alternates: { canonical: "/tramites" },
};

export default async function TramitesPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const categories = getCategories();
  const all = getProcedures();
  const procedures = categoria
    ? all.filter((p) => p.category === categoria)
    : all;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">
        Guías de trámites
      </h1>
      <p className="mt-2 max-w-xl text-ink-soft">
        Cada guía indica requisitos, pasos, costo estimado y la fuente oficial.
        Los trámites municipales tienen su versión por ciudad.
      </p>

      <nav aria-label="Categorías" className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/tramites"
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            !categoria
              ? "bg-primary text-white"
              : "bg-primary-soft text-primary hover:bg-primary hover:text-white"
          }`}
        >
          Todos
        </Link>
        {categories.map((c) => (
          <Link
            key={c}
            href={`/tramites?categoria=${encodeURIComponent(c)}`}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              categoria === c
                ? "bg-primary text-white"
                : "bg-primary-soft text-primary hover:bg-primary hover:text-white"
            }`}
          >
            {c}
          </Link>
        ))}
      </nav>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {procedures.map((p) => (
          <ProcedureCard key={p.slug} procedure={p} />
        ))}
      </div>

      {procedures.length === 0 && (
        <p className="mt-10 text-center text-ink-soft">
          No hay trámites en esta categoría todavía.{" "}
          <Link href="/chat" className="font-semibold text-primary">
            Preguntale a Yati
          </Link>{" "}
          — igual te puede orientar.
        </p>
      )}
    </div>
  );
}
