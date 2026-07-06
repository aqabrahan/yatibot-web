import Link from "next/link";
import type { Procedure, Requirement, Step } from "@/lib/types";
import { citySlug } from "@/lib/data";
import { Checklist } from "@/components/Checklist";
import { AppBanner } from "@/components/AppBanner";

interface Props {
  procedure: Procedure;
  /** When rendering a city variant page */
  regionName?: string;
  requirements: Requirement[];
  steps: Step[];
  estimatedCost?: number | null;
  estimatedTime?: string | null;
  officialUrl?: string | null;
  tips: string[];
  notes?: string | null;
  lastVerifiedAt?: string | null;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-BO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function ProcedureView({
  procedure,
  regionName,
  requirements,
  steps,
  estimatedCost,
  estimatedTime,
  officialUrl,
  tips,
  notes,
  lastVerifiedAt,
}: Props) {
  const title = regionName
    ? `${procedure.name} en ${regionName}`
    : procedure.name;

  const otherCities = (procedure.variants ?? [])
    .map((v) => v.municipality ?? v.department)
    .filter((c) => c !== regionName);

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {/* Breadcrumb */}
      <nav aria-label="Ruta" className="mb-4 text-sm text-ink-faint">
        <Link href="/tramites" className="hover:text-primary">
          Trámites
        </Link>
        <span aria-hidden="true"> / </span>
        {regionName ? (
          <>
            <Link
              href={`/tramites/${procedure.slug}`}
              className="hover:text-primary"
            >
              {procedure.name}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-ink-soft">{regionName}</span>
          </>
        ) : (
          <span className="text-ink-soft">{procedure.name}</span>
        )}
      </nav>

      {/* Header */}
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {procedure.institution}
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">
          {procedure.description}
        </p>

        <dl className="mt-5 flex flex-wrap gap-3">
          {estimatedCost != null && (
            <div className="rounded-xl bg-primary-soft px-4 py-2.5">
              <dt className="text-xs font-medium text-ink-soft">Costo</dt>
              <dd className="tabular font-display text-base font-bold text-primary">
                {estimatedCost === 0 ? "Gratuito" : `Bs. ${estimatedCost}`}
              </dd>
            </div>
          )}
          {estimatedTime && (
            <div className="rounded-xl bg-primary-soft px-4 py-2.5">
              <dt className="text-xs font-medium text-ink-soft">Tiempo</dt>
              <dd className="font-display text-base font-bold text-primary">
                {estimatedTime}
              </dd>
            </div>
          )}
        </dl>
      </header>

      {/* Municipal notice + city links */}
      {procedure.scope === "MUNICIPAL" && (
        <aside className="mt-6 rounded-2xl border border-warning/30 bg-warning-soft p-5">
          <p className="text-sm font-semibold text-warning">
            ⚠ Este trámite varía según el municipio
          </p>
          {!regionName && (
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
              Los requisitos de abajo son generales. Elegí tu ciudad para ver
              los requisitos exactos de tu alcaldía:
            </p>
          )}
          {otherCities.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {otherCities.map((c) => (
                <Link
                  key={c}
                  href={`/tramites/${procedure.slug}/${citySlug(c)}`}
                  className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-primary hover:text-white"
                >
                  {c}
                </Link>
              ))}
            </div>
          )}
        </aside>
      )}

      {notes && (
        <p className="mt-4 rounded-xl bg-paper p-4 text-sm leading-relaxed text-ink-soft">
          {notes}
        </p>
      )}

      {/* Requirements checklist */}
      {requirements.length > 0 && (
        <section className="mt-8 rounded-2xl border border-line bg-surface p-6">
          <h2 className="mb-4 font-display text-lg font-bold">Requisitos</h2>
          <Checklist requirements={requirements} />
        </section>
      )}

      {/* Steps */}
      {steps.length > 0 && (
        <section className="mt-6 rounded-2xl border border-line bg-surface p-6">
          <h2 className="mb-5 font-display text-lg font-bold">
            Pasos a seguir
          </h2>
          <ol className="flex flex-col">
            {steps.map((step, i) => (
              <li key={step.order} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-white">
                    {step.order}
                  </span>
                  {i < steps.length - 1 && (
                    <span
                      className="my-1 w-0.5 flex-1 bg-line"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold leading-6">{step.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Tips */}
      {tips.length > 0 && (
        <section className="mt-6 rounded-2xl border border-warning/25 bg-warning-soft p-6">
          <h2 className="mb-3 font-display text-lg font-bold text-warning">
            💡 Datos que te ahorran tiempo
          </h2>
          <ul className="flex flex-col gap-2">
            {tips.map((tip, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm leading-relaxed text-ink"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warning"
                  aria-hidden="true"
                />
                {tip}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Trust: source + verification */}
      <section className="mt-6 flex flex-col gap-2 rounded-2xl bg-paper p-5 text-sm text-ink-soft">
        {officialUrl && (
          <p>
            🛡 Fuente oficial:{" "}
            <a
              href={officialUrl}
              rel="noopener noreferrer"
              target="_blank"
              className="font-medium text-primary underline"
            >
              {officialUrl.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          </p>
        )}
        <p>
          {lastVerifiedAt
            ? `✓ Información verificada el ${formatDate(lastVerifiedAt)}.`
            : "⚠ Información referencial en proceso de verificación — confirmá en la fuente oficial antes de ir."}
        </p>
      </section>

      {/* CTA */}
      <div className="mt-8">
        <Link
          href={`/chat?q=${encodeURIComponent(`Tengo una duda sobre: ${title}`)}`}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent-strong"
        >
          ¿Tenés una duda? Preguntale a Yati
        </Link>
      </div>

      <div className="mt-10">
        <AppBanner />
      </div>
    </article>
  );
}
