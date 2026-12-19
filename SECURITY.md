# Security Policy

Techora uses a **static-first** architecture to minimize the attack surface.

## Security Layers
1. **Infrastructure**: HTTPS enforced via Cloudflare, DDoS protection, 2FA on GitHub/Cloudflare/registrar, restricted DNS access.
2. **HTTP Security Headers** (`public/_headers`): CSP tailored for AdSense & GA4, HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY`.
3. **JavaScript Safety**: Zero `eval()`, no unverified dynamic script injection, safe `textContent` DOM updates, lockfile pinning.
4. **Content Hygiene**: Controlled Markdown rendering, external links carry `rel="noopener noreferrer"`, no secrets committed to Git.
5. **Ad Integrity**: Official AdSense script only, reserved slot heights to prevent CLS, strict separation from navigation/buttons.

## Reporting a Vulnerability
Please report security issues privately to the project maintainer email configured in `PUBLIC_CONTACT_EMAIL`.
