/**
 * Data source for procedures.
 *
 * Today it reads the JSON files bundled in data/procedures/ (the same
 * canonical files that seed yatibot-api), so the site builds and deploys
 * with zero infrastructure. When the API + DB are live, point getProcedures
 * at `${process.env.API_URL}/procedures` and redeploy — the page components
 * don't change.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Procedure, ProcedureVariant } from "./types";

const DATA_DIR = join(process.cwd(), "data/procedures");

let cache: Procedure[] | null = null;

export function getProcedures(): Procedure[] {
  if (cache) return cache;
  cache = readdirSync(DATA_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(DATA_DIR, f), "utf-8")) as Procedure)
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
  return cache;
}

export function getProcedureBySlug(slug: string): Procedure | undefined {
  return getProcedures().find((p) => p.slug === slug);
}

export function getCategories(): string[] {
  return [...new Set(getProcedures().map((p) => p.category))].sort((a, b) =>
    a.localeCompare(b, "es")
  );
}

export function citySlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getVariantByCitySlug(
  procedure: Procedure,
  slug: string
): ProcedureVariant | undefined {
  return (procedure.variants ?? []).find(
    (v) => citySlug(v.municipality ?? v.department) === slug
  );
}

/** Effective (base + variant merge) view used by variant pages. */
export function mergeVariant(procedure: Procedure, variant: ProcedureVariant) {
  const requirements = variant.requirementsOverride?.length
    ? variant.requirementsOverride
    : [...procedure.requirements, ...(variant.extraRequirements ?? [])];

  return {
    requirements,
    steps: variant.stepsOverride?.length ? variant.stepsOverride : procedure.steps,
    estimatedCost: variant.estimatedCost ?? procedure.estimatedCost,
    estimatedTime: variant.estimatedTime ?? procedure.estimatedTime,
    officialUrl: variant.officialUrl ?? procedure.officialUrl,
    tips: [...(procedure.tips ?? []), ...(variant.tips ?? [])],
    notes: variant.notes ?? null,
    regionName: variant.municipality ?? variant.department,
  };
}
