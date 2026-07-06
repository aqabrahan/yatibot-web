import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProcedures,
  getProcedureBySlug,
  getVariantByCitySlug,
  mergeVariant,
  citySlug,
} from "@/lib/data";
import { howToJsonLd, faqJsonLd } from "@/lib/jsonld";
import { ProcedureView } from "@/components/ProcedureView";

/**
 * One URL per city variant: "licencia de funcionamiento la paz" as a search
 * maps to an exact page. Nobody else in Bolivia has this.
 */
export function generateStaticParams() {
  return getProcedures().flatMap((p) =>
    (p.variants ?? []).map((v) => ({
      slug: p.slug,
      ciudad: citySlug(v.municipality ?? v.department),
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; ciudad: string }>;
}): Promise<Metadata> {
  const { slug, ciudad } = await params;
  const procedure = getProcedureBySlug(slug);
  if (!procedure) return {};
  const variant = getVariantByCitySlug(procedure, ciudad);
  if (!variant) return {};

  const region = variant.municipality ?? variant.department;
  return {
    title: `${procedure.name} en ${region}: requisitos y pasos ${new Date().getFullYear()}`,
    description: `Requisitos exactos para ${procedure.name.toLowerCase()} en ${region}. Guía con fuente oficial del municipio.`,
    alternates: { canonical: `/tramites/${slug}/${ciudad}` },
  };
}

export default async function ProcedureVariantPage({
  params,
}: {
  params: Promise<{ slug: string; ciudad: string }>;
}) {
  const { slug, ciudad } = await params;
  const procedure = getProcedureBySlug(slug);
  if (!procedure) notFound();
  const variant = getVariantByCitySlug(procedure, ciudad);
  if (!variant) notFound();

  const merged = mergeVariant(procedure, variant);
  const title = `${procedure.name} en ${merged.regionName}`;
  const url = `/tramites/${slug}/${ciudad}`;

  const howTo = howToJsonLd({
    title,
    description: procedure.description,
    url,
    requirements: merged.requirements,
    steps: merged.steps,
    estimatedCost: merged.estimatedCost,
    currency: procedure.currency,
  });
  const faq = faqJsonLd({
    title,
    requirements: merged.requirements,
    estimatedCost: merged.estimatedCost,
    estimatedTime: merged.estimatedTime,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }}
      />
      {faq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
        />
      )}
      <ProcedureView
        procedure={procedure}
        regionName={merged.regionName}
        requirements={merged.requirements}
        steps={merged.steps}
        estimatedCost={merged.estimatedCost}
        estimatedTime={merged.estimatedTime}
        officialUrl={merged.officialUrl}
        tips={merged.tips}
        notes={merged.notes}
        lastVerifiedAt={variant.lastVerifiedAt ?? procedure.lastVerifiedAt}
      />
    </>
  );
}
