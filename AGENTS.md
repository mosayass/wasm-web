# AGENTS.md — Wasm Technologies Website

Standing rules for all agents working in `wasm-technologies-web`.

## Brand & Legal
- **Wasm Technologies** is an independent software studio brand. Do **not** write "Inc.", "Ltd.", "LLC", or claim registered corporate status.
- Apps are currently published under developer **Ihab A. A. Abuwardah**.

## Design Direction
- **Anthropic-inspired editorial minimalism**: calm, high-whitespace, typography-first layout structured with `1px` hairline dividers.
- **Strictly NO generic AI-template clichés**:
  - No dark neon gradients
  - No glowing blobs or mesh backgrounds
  - No bento grids
  - No 3-column icon-in-a-circle feature cards

## Design Tokens (Paper Mushaf Palette)
Define and maintain all design tokens in `src/styles/tokens.css` (and mirrored for static legal pages in `public/alqalam/legal.css`):
- **Background:** `#FDF9F1` (warm parchment)
- **Primary Accent / Buttons:** `#265C4B` (deep teal-green)
- **Secondary Accent / Fine Rules:** `#B89758` (muted gold)
- **Primary Text / Ink:** `#121615`
- **Headlines:** `Noto Serif`
- **Body & Labels:** `Outfit` (with sans-serif fallback)
- **Arabic (`html[lang="ar"]`):** `Noto Naskh Arabic`

## Self-Hosted Fonts
- Never load fonts from external CDNs (no Google Fonts `<link>` tags anywhere in HTML).
- React MPA pages self-host fonts via `@fontsource/noto-serif`, `@fontsource/outfit`, and `@fontsource/noto-naskh-arabic` imported through `src/styles/fonts.ts`.
- Static HTML legal/support pages self-host `Noto Serif`, `Outfit`, and `Noto Naskh Arabic` `.woff2` files from `public/fonts/` via `public/alqalam/legal.css` with zero external CDN requests.

## Bilingual EN/AR & RTL Support
- React MPA pages support English (`en`, `ltr`) and Arabic (`ar`, `rtl`) via `src/i18n.ts`, persisting selection in `localStorage` and keeping `document.documentElement.lang` and `document.documentElement.dir` synchronized.
- Use CSS logical properties (`margin-inline`, `padding-inline`, `border-block-*`, etc.) so RTL layout and spacing mirror cleanly.
- Static store/legal pages render BOTH English (`#en`, `dir="ltr"`) and Arabic (`#ar`, `dir="rtl"`) directly in static HTML so crawlers and store reviewers can inspect both without JS.

## Routing & Build Architecture (Vite MPA + Static Store Pages)
- `vite.config.ts` builds as a Vite Multi-Page App (`build.rollupOptions.input`):
  - `/` -> `index.html` (`src/main.tsx` / `src/App.tsx`)
  - `/alqalam` -> `alqalam/index.html` (`src/alqalam-main.tsx` / `src/AlqalamApp.tsx`)
- Store and legal pages are static HTML files under `public/alqalam/` sharing `public/alqalam/legal.css`:
  - `/alqalam/privacy` -> `public/alqalam/privacy/index.html`
  - `/alqalam/terms` -> `public/alqalam/terms/index.html`
  - `/alqalam/delete-account` -> `public/alqalam/delete-account/index.html`
  - `/alqalam/support` -> `public/alqalam/support/index.html`
- Local legal drafts (`private_policy.txt`, `private_policy.txt.txt`) are git-ignored and must never be deployed into `dist/`.
