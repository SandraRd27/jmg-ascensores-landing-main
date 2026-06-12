# AGENTS.md

Guidance for AI agents (Claude Code, etc.) working in this repository.

## What this is

Single-page, mobile-first **B2B landing page** for **J.M.G. Ascensores S.R.L.**, an
elevator maintenance/installation company in Lima, Perú. It is a **static Vite + React SPA**
(one route, no backend) deployed to **Vercel**.

> Originally generated on the Lovable platform with TanStack Start. It was migrated off
> Lovable to a plain Vite SPA — there is **no TanStack Start/Router, no Nitro, no SSR, no
> server functions**. Don't reintroduce them; this is a static site.

## Stack

- **Vite 7** + **React 19** (SPA, no SSR), **TypeScript** (strict, bundler resolution, `@/*` → `src/*`).
- **Tailwind CSS v4** + **shadcn/ui** (new-york style, slate base) + **lucide-react** icons.
- **react-hook-form** (only inside `ui/form.tsx`).
- **Bun** is the package manager (`bun.lock`, `bunfig.toml`).

## Commands

```bash
bun install            # install deps (24h supply-chain guard — see bunfig.toml)
bun run dev            # Vite dev server
bun run build          # production build → dist/
bun run preview        # serve the production build locally
bun run lint           # ESLint (flat config)
bun run format         # Prettier write
```

> There is **no test runner configured** — no Vitest/Jest/Playwright, no `test` script. Don't invent one; ask before adding a testing stack.

## App structure

- **`index.html`** (project root) is the Vite entry. **All SEO/meta is static here**: `<title>`, description, Open Graph / Twitter tags, the Google Tag Manager snippet (`GTM-TSWTRBKB`), Inter fonts, and the OG image (`/og-image.png`, self-hosted in `public/`). **To change SEO, edit `index.html`** — there is no runtime head management.
- **`src/main.tsx`** mounts React (`createRoot`) and imports `styles.css`.
- **`src/App.tsx`** defines all routes (`react-router-dom`) and renders the landing at `/` inside a `<Landing>` component (`LangProvider` + all sections + floating widgets) wrapped in a minimal `ErrorBoundary`.
- **`react-router-dom` is now installed** — routes: `/` (landing), `/admin/login`, `/admin/*` (protected). Do not add a full-stack framework.
- Sections live in `src/components/landing/`; admin module in `src/components/admin/`; shadcn primitives in `src/components/ui/`; `cn()` in `src/lib/utils.ts`; the `useLang` hook in `src/components/landing/LangContext.tsx`.

## Styling & design system

- Theme tokens in **`src/styles.css`**: semantic colors in **oklch** under `:root`/`.dark`, mapped to utilities via `@theme inline`.
- **Brand colors are an exception**: raw HEX in `@theme` (`--color-brand-blue #005BAA`, `-blue-dark #003B73`, `-yellow #F5B301` (CTAs only), `-gray #D9D9D9`, `-graphite #333333`). Landing components mostly use **inline arbitrary HEX** (`text-[#005baa]`, `bg-[#003b73]`) rather than the brand utilities — match that existing pattern when editing landing code.
- The full shadcn component set is installed under `src/components/ui/`, but the landing only uses a handful. The unused ones are **tree-shaken from the bundle** (no runtime cost); prune them and their deps only if you want a leaner repo.

## i18n

Lightweight **in-memory dict**, not a library: `translations.ts` (ES/EN/PT) + `LangContext.tsx`
(`useState`, ES default) exposed via the `useLang()` hook. Add visible strings to `translations.ts`.

## Integrations (client's accounts — keep, but currently hardcoded)

- **Analytics**: GTM `GTM-TSWTRBKB` in `index.html`. CTAs carry `data-analytics-event="..."` attributes — preserve them.
- **Lead form** (`LeadCapture.tsx`) posts to **Brevo** via `fetch(..., { mode: "no-cors" })`; the opaque response is intentionally ignored and the success UI shows unconditionally.
- WhatsApp links and the chatbot panel are UI in `src/components/landing/`.
- These IDs/URLs are hardcoded; moving them to `VITE_*` env vars is a reasonable cleanup.

## Admin module

Protected back-office for managing clients. Lives entirely in `src/components/admin/`.

- **Route**: `/admin` (redirects to `/admin/clientes`); login at `/admin/login`
- **Auth**: Supabase Auth (email/password). `AdminLayout.tsx` checks the session and redirects unauthenticated users to `/admin/login`.
- **CRUD**: `ClientesPage.tsx` + `ClienteDialog.tsx` — table, create/edit dialog, delete confirmation.
- **Supabase client**: `src/lib/supabase.ts` (singleton). Types: `src/types/cliente.ts`.
- **Table**: `clientes` in Supabase with RLS enabled — only authenticated users can read/write.
- **Env vars required** (see `.env.example`):
  - `VITE_SUPABASE_URL` — base project URL (`https://<ref>.supabase.co`, no `/rest/v1/`)
  - `VITE_SUPABASE_ANON_KEY` — anon public key from Settings → API

## Deploy (Vercel)

- Static SPA: Vercel auto-detects Vite (build `vite build`, output `dist/`). `vercel.json` adds an SPA rewrite (`/(.*)` → `/index.html`); real files in `public/` (e.g. `/og-image.png`, `/favicon.ico`) are served before the rewrite.

## Conventions

- **Conventional commits**; no AI attribution / `Co-Authored-By`.
- Prettier: `printWidth 100`, double quotes, semicolons, `trailingComma: all`.
- Bun keeps a 24h supply-chain guard (`minimumReleaseAge` in `bunfig.toml`).
