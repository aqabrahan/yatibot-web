import Link from "next/link";
import type { Procedure } from "@/lib/types";

const SCOPE_LABEL: Record<Procedure["scope"], string> = {
  NACIONAL: "Nacional",
  DEPARTAMENTAL: "Departamental",
  MUNICIPAL: "Varía por ciudad",
};

export function ProcedureCard({ procedure }: { procedure: Procedure }) {
  return (
    <Link
      href={`/tramites/${procedure.slug}`}
      className="group flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md active:translate-y-0"
    >
      <div className="flex items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-primary">
          {procedure.institution}
        </span>
        <span
          className={
            procedure.scope === "MUNICIPAL"
              ? "rounded-full bg-warning-soft px-2.5 py-1 text-warning"
              : "rounded-full bg-success-soft px-2.5 py-1 text-success"
          }
        >
          {SCOPE_LABEL[procedure.scope]}
        </span>
      </div>
      <h3 className="font-display text-base font-semibold leading-snug text-ink group-hover:text-primary">
        {procedure.name}
      </h3>
      <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">
        {procedure.description}
      </p>
      <div className="mt-auto flex gap-4 pt-1 text-sm text-ink-soft">
        {procedure.estimatedCost != null && (
          <span className="tabular font-medium text-ink">
            {procedure.estimatedCost === 0
              ? "Gratuito"
              : `Bs. ${procedure.estimatedCost}`}
          </span>
        )}
        {procedure.estimatedTime && <span>{procedure.estimatedTime}</span>}
      </div>
    </Link>
  );
}
