@AGENTS.md

# YatiBot Web — guía para Claude Code

Sitio Next.js 16 (App Router) + Tailwind v4. Es el canal de adquisición SEO de YatiBot; ver README.md para arquitectura y rutas.

## Reglas del proyecto

- **Código en inglés, UI en español boliviano (voseo)** — misma convención que yatibot-api y yatibot-app.
- **Design tokens**: todos los colores/fuentes viven en `app/globals.css` (`:root` + `@theme inline`). Nunca hardcodear hex en componentes; usar las utilidades (`bg-paper`, `text-ink`, `bg-primary`, `text-accent`, `border-line`, etc.).
- **Mobile-first**: targets táctiles ≥44px (`min-h-11`), sin scroll horizontal, números con `.tabular`.
- **Datos**: `lib/data.ts` lee `data/procedures/*.json` (copiados de yatibot-api). El shape está en `lib/types.ts`. No editar los JSON aquí — se editan en yatibot-api y se copian.
- **SEO**: cada página de trámite emite JSON-LD (`lib/jsonld.ts`, HowTo + FAQPage) y canonical. `/chat` es `noindex`.
- **Params son Promise** (Next 16): `const { slug } = await params`.

## Comandos

```bash
npm run dev        # dev server
npm run build      # build + SSG (verifica que las 17+ páginas generen)
npm run lint       # eslint
npx tsc --noEmit   # typecheck
```
