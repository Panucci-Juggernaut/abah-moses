# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Portfolio website for Abah Moses, with a public site and an admin area. The admin area has owner-only sign-in but no content management yet. Setup and deployment steps are in `README.md`.

## Commands

- `npm run dev` — dev server (Turbopack) on http://localhost:3000
- `npm run build` — production build (also the main type/config check)
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)
- `npm run db:migrate` — create/apply migrations in development (`db:deploy` for production)
- `npm run owner:set` — create the owner or reset their password (interactive)

No test runner is configured yet; `tests/` is empty.

## Stack & versions

Next.js 16.5 (App Router), React 19.3, TypeScript strict, Tailwind CSS v4, `lucide-react` for icons, NextAuth v5 beta (pinned), Prisma 7 on Neon Postgres, Zod 4. Keep `prisma` and `@prisma/*` on version 7: a plain `npm install prisma` brings in 8, which is incompatible. Per AGENTS.md, this Next.js differs from training data — check `node_modules/next/dist/docs/` before using any Next API.

## Architecture

- **Route groups:** `app/(public)/` (public site) has a layout with `<Header />` + `<main>`; `app/(admin)/` (admin area) has a slim bar with sign-out; `app/(auth)/` holds `/login` with no header. `app/layout.tsx` is the root: Noto Sans font (Verdana-like, as `--font-sans`), global CSS, and metadata with a `%s | APP_NAME` title template.
- **Cache Components is on** (`cacheComponents: true` + `partialPrefetching: true` in `next.config.ts`). Data fetching is dynamic by default; opt into caching with the `use cache` directive / `cacheLife` / `cacheTag`. Do not add `runtime` route segment exports (unsupported with Cache Components). Old `export const dynamic/revalidate` patterns don't apply — see `node_modules/next/dist/docs/app/guides/migrating-to-cache-components.md`.
- **Styling:** Tailwind v4 is loaded through a Turbopack CSS rule (`@tailwindcss/turbopack` loader in `next.config.ts`), not PostCSS. Global stylesheet is `app/globals.css` (`@import "tailwindcss"`). CSS Modules that use Tailwind's `@apply` must `@reference` the global stylesheet (see `components/layout/header/header.module.css`).
- **UI kit: shadcn/ui** (`components.json`, style `base-nova`, built on **Base UI** `@base-ui/react`, not Radix). Add primitives with `npx shadcn@latest add <name>`; they land as single files in `components/ui/` (named exports, e.g. `import { Button } from "@/components/ui/button"`). Prefer a shadcn component over hand-rolling one. `cn` comes from the `cn` package, re-exported by `lib/utils.ts`.
  - Base UI API differs from Radix: no `asChild`. Render as another element with `render`, e.g. `<Button nativeButton={false} render={<a href="#" />}>`. ToggleGroup `value` is an array.
- **Theme colors:** shadcn token names only (`background`, `foreground`, `card`, `primary`, `secondary`, `muted`/`muted-foreground`, `accent`, `destructive`, `border`, `input`, `ring`, `chart-*`, `sidebar-*`), defined in `app/globals.css` as `light-dark(<light>, <dark>)` CSS vars and exposed via `@theme inline`. There is no `.dark` class block: mode follows the OS unless the user picks one in `ThemeToggle` (`components/layout/theme-toggle`), which stores it in `localStorage` and sets `data-theme` on `<html>`; an inline script in `app/layout.tsx` (from `lib/theme.ts`) applies it before first paint, so keep `suppressHydrationWarning` on `<html>`. A custom `dark:` variant in `globals.css` matches this, so shadcn's `dark:` classes work. `primary` is lime in dark mode and deep lime in light mode (bright lime is unreadable as text on light). If shadcn's CLI re-adds a `.dark { ... }` block or oklch defaults to `globals.css`, remove them.
- **Own components** (non-shadcn, e.g. `components/layout/*`): one kebab-case folder per component: `<name>.tsx` (default export), optional `<name>.module.css`, and an `index.tsx` barrel (`export { default } from "./<name>"`). Import via the folder: `@/components/layout/header`. Don't edit this pattern into `components/ui/` (shadcn-owned).
  - Keep JSX lean: compose shadcn components; put component- or page-specific layout styles in the module as semantic classes built with `@apply`. Each module starts with `@reference` to `app/globals.css` (relative path) so theme tokens/utilities resolve. Pages follow the same pattern (`page.module.css`).
  - State styles go in CSS selectors, not conditional classNames (e.g. `.link:hover .arrow`, `.link [data-slot="card"]`).
  - `@apply` only accepts Tailwind utilities, not other module classes; compose with multiple `className`s instead.
  - Move non-trivial logic out of components into `lib/` (e.g. the theme store in `lib/theme.ts`).
- **Admin auth:** every admin page, data read and server action must call `requireOwner()` from `lib/dal.ts`, inside `<Suspense>` when rendering. `proxy.ts` is only a cookie check, and layouts don't re-run on every navigation, so neither is enough. Never put session checks in `use cache` (including `private`): password resets must take effect immediately.
  - `auth.config.ts` is shared with the proxy, so keep database and hashing imports out of it. `auth.ts` adds the credentials check, which runs validation and rate limiting in `services/auth.ts` for every sign-in route.
- **Data layers:** pages/actions → `services/` → `repositories/` → `getPrisma()`. Only repositories query Prisma. Zod schemas live in `lib/validations/`. The client is generated into `generated/prisma` (gitignored). `getPrisma()` and `getEnv()` are lazy so builds and public pages work without a database.
- **Config/constants:** `lib/constants/index.ts` reads `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_DESCRIPTION`, `NEXT_PUBLIC_SERVER_URL` with fallbacks. Env vars live in `.env` (template: `.env.example`).
- Path alias `@/*` maps to the repo root.

## Spec workflow

- `/spec <idea>` (`.claude/commands/spec.md`) requires a clean working tree, creates branch `claude/feature/<slug>`, and writes `_specs/<slug>.md` following `_specs/template.md`. Specs describe behaviour only, no implementation code.
- `_plans/` holds implementation plans.
- `/commit-message` (`.claude/commands/commit-message.md`) drafts commit messages from the diff.
