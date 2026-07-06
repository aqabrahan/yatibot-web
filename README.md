# YatiBot Web

Sitio público de YatiBot — asistente IA de trámites bolivianos. Este repo es el **canal de adquisición**: páginas SEO por trámite (y por ciudad) + chat. La app nativa ([yatibot-app](https://github.com/aqabrahan/yatibot-app)) es el canal de retención; la API ([yatibot-api](https://github.com/aqabrahan/yatibot-api)) sirve el chat RAG.

## Stack

- **Next.js 16** (App Router, SSG) + TypeScript
- **Tailwind CSS v4** — design tokens como CSS variables en `app/globals.css` (`:root` + `@theme`): cambiar marca/theme = editar un archivo
- Fuentes self-hosted vía `next/font` (Sora display + Inter body) — cero requests externos

## Rutas

| Ruta | Tipo | Descripción |
|---|---|---|
| `/` | Static | Home: caja de pregunta + guías + funnel app |
| `/tramites` | Dynamic | Índice con filtro por categoría |
| `/tramites/[slug]` | SSG | Guía por trámite con JSON-LD `HowTo` + `FAQPage` |
| `/tramites/[slug]/[ciudad]` | SSG | Variante municipal (ej. `/tramites/licencia-funcionamiento/la-paz`) |
| `/chat` | Dynamic | Chat con Yati (cliente, consume yatibot-api; `noindex`) |
| `/sitemap.xml`, `/robots.txt` | Static | Generados desde los datos |

## Datos

Hoy el sitio lee los JSON de `data/procedures/` (copia de los canónicos de yatibot-api) — **builds y deploys sin infraestructura**. Cuando la API + DB estén en producción, apuntar `lib/data.ts` a la API (documentado en el propio archivo).

Al agregar/actualizar trámites en yatibot-api, sincronizar:

```bash
cp ../yatibot-api/data/procedures/*.json data/procedures/ && npm run build
```

## Desarrollo

```bash
cp .env.example .env.local   # configurar NEXT_PUBLIC_API_URL para el chat
npm install
npm run dev                  # http://localhost:3000 (usar PORT=3001 si la API ocupa el 3000)
```

## Deploy

Vercel o Cloudflare Pages (free tier). Configurar env vars de `.env.example`. El chat requiere la API desplegada y `CORS_ORIGIN` de la API apuntando al dominio del sitio.

## Design system

Tokens en `app/globals.css`: paleta papel cálido + azul andino (`#1B4F72`, compartido con la app) + terracota de acción, franja aguayo como firma de marca, mobile-first, targets táctiles ≥44px, números tabulares.
