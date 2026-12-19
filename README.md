# Techora

> Clear technology guides. Real solutions. No unnecessary complexity.

A modular, static-first technology knowledge platform built with **Astro**, **TypeScript**, **CSS**, **Markdown/MDX**, and **Pagefind**. Designed for speed, SEO clarity, security by design, editorial rigor, and future EN/RU localization.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

## Production Build & Quality Checks

```bash
npm run validate:content
npm run validate:links
npm run build
```

`npm run build` runs content validation, link checking, static Astro compilation, Pagefind search indexing, SEO auditing, and outputs a build report.

## Architecture

- `src/content/guides/` — Markdown guides grouped by category with strict Zod frontmatter schema.
- `src/components/` — Isolated UI components (`Header`, `Footer`, `Sidebar`, `TableOfContents`, `AdSlot`, `CodeBlock`, `FeedbackWidget`, `CookieConsent`, etc.).
- `src/config/` — Decoupled configuration for SEO, HTTP security headers / CSP, and Google AdSense.
- `src/data/` — Navigation, categories (EN + RU i18n keys), site constants, and UI settings.
- `src/styles/` — Modular design system with light (default) and dark theme tokens.
- `scripts/` — Automated pre-deployment validation (`validate-content.mjs`, `validate-links.mjs`, `check-seo.mjs`, `build-report.mjs`).
- `public/_headers` — Cloudflare Pages HTTP security headers including AdSense/GA4-compatible CSP.
- `.github/workflows/deploy.yml` — Automated CI/CD pipeline for Cloudflare Pages.

## Adding a New Guide

1. Create a `.md` file inside `src/content/guides/<category>/<slug>.md`.
2. Fill in the required frontmatter fields defined in `src/content/config.ts`.
3. Follow the editorial structure: Quick Answer → Before You Begin → Step-by-Step Instructions → Common Mistakes → FAQ.
4. Run `npm run validate:content && npm run validate:links` before committing.

## Deployment (Cloudflare Pages)

1. Connect your GitHub repository to Cloudflare Pages.
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Set environment variables (`SITE_URL`, `PUBLIC_CONTACT_EMAIL`, and later `PUBLIC_GA4_ID`, `PUBLIC_ADSENSE_CLIENT`).

## Enabling Russian Localization (i18n)

UI strings and category labels already live in `src/utils/i18n.ts` and `src/data/categories.ts` with `en` and `ru` keys. To activate `/ru/`, add `locale: "ru"` guides under `src/content/guides/` and create `src/pages/ru/` wrappers pointing to the shared layouts.
