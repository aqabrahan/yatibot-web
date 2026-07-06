import type { Requirement, Step } from "./types";
import { SITE } from "./site";

/**
 * schema.org HowTo — makes procedure pages eligible for rich results
 * ("Pasos: 1, 2, 3…" directly in Google).
 */
export function howToJsonLd(args: {
  title: string;
  description: string;
  url: string;
  requirements: Requirement[];
  steps: Step[];
  estimatedCost?: number | null;
  currency?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: args.title,
    description: args.description,
    url: `${SITE.url}${args.url}`,
    inLanguage: "es",
    ...(args.estimatedCost != null && args.estimatedCost > 0
      ? {
          estimatedCost: {
            "@type": "MonetaryAmount",
            currency: args.currency ?? "BOB",
            value: args.estimatedCost,
          },
        }
      : {}),
    supply: args.requirements.map((r) => ({
      "@type": "HowToSupply",
      name: r.item,
    })),
    step: args.steps.map((s) => ({
      "@type": "HowToStep",
      position: s.order,
      name: s.title,
      text: s.description,
    })),
  };
}

/** schema.org FAQPage from the natural questions each procedure answers. */
export function faqJsonLd(args: {
  title: string;
  requirements: Requirement[];
  estimatedCost?: number | null;
  estimatedTime?: string | null;
}) {
  const questions: { q: string; a: string }[] = [];

  if (args.requirements.length > 0) {
    questions.push({
      q: `¿Qué requisitos necesito para ${args.title.toLowerCase()}?`,
      a: args.requirements.map((r) => r.item).join("; ") + ".",
    });
  }
  if (args.estimatedCost != null) {
    questions.push({
      q: `¿Cuánto cuesta ${args.title.toLowerCase()}?`,
      a:
        args.estimatedCost === 0
          ? "El trámite es gratuito."
          : `El costo estimado es de Bs. ${args.estimatedCost}.`,
    });
  }
  if (args.estimatedTime) {
    questions.push({
      q: `¿Cuánto demora ${args.title.toLowerCase()}?`,
      a: `El tiempo estimado es: ${args.estimatedTime}.`,
    });
  }

  if (questions.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
