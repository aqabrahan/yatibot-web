import { SITE } from "@/lib/site";

/** App-download funnel: web acquires, the native app retains. */
export function AppBanner() {
  return (
    <section className="rounded-2xl bg-primary px-6 py-8 text-white sm:px-10">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">
            Llevá tus trámites en el bolsillo
          </h2>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-white/85">
            Con la app recibís recordatorios antes de que venza tu CI, SOAT o
            licencia — y guardás tus checklists.
          </p>
        </div>
        {SITE.playStoreUrl ? (
          <a
            href={SITE.playStoreUrl}
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Descargar en Google Play
          </a>
        ) : (
          <span className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white/90">
            Muy pronto en Google Play
          </span>
        )}
      </div>
    </section>
  );
}
