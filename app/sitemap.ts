import type { MetadataRoute } from "next";
import { getProcedures, citySlug } from "@/lib/data";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const procedures = getProcedures();

  const procedureUrls = procedures.map((p) => ({
    url: `${SITE.url}/tramites/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const variantUrls = procedures.flatMap((p) =>
    (p.variants ?? []).map((v) => ({
      url: `${SITE.url}/tramites/${p.slug}/${citySlug(v.municipality ?? v.department)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  return [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/tramites`, changeFrequency: "weekly", priority: 0.9 },
    ...procedureUrls,
    ...variantUrls,
  ];
}
