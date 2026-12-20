# Changelog

All notable changes to Techora are documented here.

## [0.1.0] - 2026-12-19

### Added
- Initial modular Astro + TypeScript static-first architecture.
- Light (default) and dark theme design system with `localStorage` persistence.
- 8 core categories with EN/RU i18n-ready labels and Windows as the primary launch cluster.
- 18 isolated UI components including 3-column article layout, TOC, command copy block, feedback widget, AdSlot placeholder, and cookie consent banner.
- Strict Content Collections Zod schema and 8 starter verified guides.
- Pagefind search integration (`src/pages/search.astro`).
- Cloudflare Pages `_headers` (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options) and `_redirects`.
- Automated pre-deployment scripts (`validate-content.mjs`, `validate-links.mjs`, `check-seo.mjs`, `build-report.mjs`).
- Full legal & editorial suite (Privacy Policy, Terms, Disclaimer, Editorial Policy, Corrections Policy, Cookie Policy, About, Contact).
- GitHub Actions CI/CD workflow for Cloudflare Pages.

## 2026-12-20

- Fixed Header.astro syntax error that broke the Cloudflare build.
- Added EN/RU language switcher (header + mobile menu) with article-to-article translation links and hreflang tags.
- Split content strictly by locale: English pages no longer list Russian guides and vice versa.
- Localized article layout, sidebar, footer, search, cookie banner and cards (RU).
- Translated all 14 existing guides to Russian and the 3 Russian guides to English; merged overlapping content.
- Added 8 new guides in both languages (sound, printer, reset PC, bootable USB, PC specs, DNS, Defender offline scan, battery).
