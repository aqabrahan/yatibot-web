import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProcedures, getProcedureBySlug } from "@/lib/data";
import { howToJsonLd, faqJsonLd } from "@/lib/jsonld";
import { ProcedureView } from "@/components/ProcedureView";

export function generateStaticParams() {
  return getProcedures().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);
  if (!procedure) return {};

  const costPart =
    procedure.estimatedCost != null
      ? procedure.estimatedCost === 0
        ? " Es gratuito."
        : ` Costo: Bs. ${procedure.estimatedCost}.`
      : "";

  return {
    title: `${procedure.name}: requisitos, costo y pasos ${new Date().getFullYear()}`,
    description: `Requisitos y pasos para ${procedure.name.toLowerCase()} (${procedure.institution}).${costPart} Guía verificada con fuente oficial.`,
    alternates: { canonical: `/tramites/${procedure.slug}` },
  };
}

export default async function ProcedurePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);
  if (!procedure) notFound();

  const url = `/tramites/${procedure.slug}`;
  const howTo = howToJsonLd({
    title: procedure.name,
    description: procedure.description,
    url,
    requirements: procedure.requirements,
    steps: procedure.steps,
    estimatedCost: procedure.estimatedCost,
    currency: procedure.currency,
  });
  const faq = faqJsonLd({
    title: procedure.name,
    requirements: procedure.requirements,
    estimatedCost: procedure.estimatedCost,
    estimatedTime: procedure.estimatedTime,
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
        requirements={procedure.requirements}
        steps={procedure.steps}
        estimatedCost={procedure.estimatedCost}
        estimatedTime={procedure.estimatedTime}
        officialUrl={procedure.officialUrl}
        tips={procedure.tips ?? []}
        lastVerifiedAt={procedure.lastVerifiedAt}
      />
    </>
  );
}
