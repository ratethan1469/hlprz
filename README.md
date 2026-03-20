# HLPRZ — Family Guide for Disability Support

Enterprise-style reference guide for **families with loved ones who have physical or developmental disabilities** (e.g., autism, Down syndrome). Built to be **accessible for low-income households**: free to use, no paywall, no sign-up required to read.

## What it covers

- **Programs** — Government and community programs (SSI, SSDI, Medicaid, waivers, respite, early intervention, housing, SNAP, etc.)
- **Savings & Budgeting** — Practical tips to save and budget when caring for someone with a disability
- **Investments for disabilities** — ABLE accounts, special needs trusts, and saving without hurting benefits
- **Resources** — Trusted organizations and links, by condition and topic

## Tech stack

- **Next.js 14** (App Router) — Fast, SEO-friendly, works on any device
- **TypeScript** — Type-safe code
- **Tailwind CSS** — Responsive, accessible styling
- **PWA-ready** — `manifest.json` for “Add to Home Screen” on mobile; add service worker later for offline use if desired

## Accessibility & low-income focus

- **No paywall** — All content readable without an account
- **Works on any device** — Responsive layout; use on phone, tablet, or shared computer
- **Accessibility** — Semantic HTML, skip link, focus styles, reduced-motion support, high-contrast consideration
- **Lightweight** — No heavy frameworks; suitable for slower connections
- **Clear disclaimers** — Content is for reference; users are directed to official sources and advisors

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & deploy

```bash
npm run build
npm start
```

Deploy to **Vercel**, **Netlify**, or any Node host. Static export is possible if you switch to static generation for all pages.

## PWA icons (optional)

Add to `public/`:

- `icon-192.png` (192×192)
- `icon-512.png` (512×512)

These are referenced in `public/manifest.json` for “Add to Home Screen” and app-like experience on mobile.

## Content and maintenance

- Copy in `src/app/` is a solid starting outline; expand with your own research and legal/financial review.
- Programs and benefits rules change; link to official sites (SSA, state Medicaid, etc.) and encourage users to confirm eligibility.
- Consider adding state-specific pages or filters later (e.g., by state for waivers and ABLE programs).

## License

Use and adapt as needed for your project. Ensure any third-party content or links comply with their terms.
