# Wasm Technologies website

Landing page for Wasm Technologies, plus the Alqalam product, legal and support pages that Google Play and the App Store link to.

## Commands

- `npm install`: install dependencies
- `npm run dev`: local development server
- `npm run build`: type-check and build into `dist/`
- `npm run preview`: serve the built site locally

## Pages

| URL | Source |
|---|---|
| `/` | `index.html`, `src/App.tsx` |
| `/alqalam` | `alqalam/index.html`, `src/AlqalamApp.tsx` |
| `/alqalam/privacy`, `/terms`, `/delete-account`, `/support` | `public/alqalam/<page>/index.html` |
| Unknown URLs | `public/404.html` |

Text for the first two pages is in `src/i18n.ts`. Legal pages contain English and Arabic; change both together.
When adding a page, also add it to `public/sitemap.xml`.

## Deploying

`wrangler.jsonc` configures Cloudflare static hosting. Build first, then run `npx wrangler deploy`, which publishes to `wasmtechnologies.com`.
On any other host, publish `dist/`, serve `<path>/index.html` for clean URLs, and use `404.html` for unknown ones.

Before deploying, check that no `[PLACEHOLDER]` text is left in `public/alqalam/`.

See `AGENTS.md` for design and content rules.
