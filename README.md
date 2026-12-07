# Mirmire Travels and Tours — Bilingual Website Prototype

Responsive 8-page prototype in English + Nepali (Next.js App Router, TypeScript, Tailwind CSS).

**Prototype only.** No production backend, database, payments, reservations, or admin.
Forms are front-end demonstrations and do not send or store real inquiries.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Static typed content (no database)
- Deployed to Vercel (free tier)

## Local development
```bash
npm install
npm run dev
```

Open http://localhost:3000 — the app will redirect to /en.

## Build
```bash
npm run build
npm run start
```

## Scope
See the project proposal and developer documentation for full scope, exclusions, and Definition of Done.

## Brand

The site uses a red-led brand palette.

- **Primary brand**: brand red (#B91C1C) — CTA buttons, brand mark, headings
- **Deep red**: #7F1D1D — footer, hover states
- **Cream**: #FAF7F2 — page background
- **Slate**: #1F2937 — body text
- **Gray**: #6B7280 — muted text
- **Warm gold**: #B58B50 — retained as a small accent only (dot in brand mark, subtle hero radial)

This palette replaces the initial navy-and-gold direction described in the original proposal. The change was implemented on a dedicated experiment branch (experiment/red-glass) and merged into main after visual approval. See commit 088559a and merge 85dc13f for the full design decision record.

All images in public/images/ are licensed placeholders, not Mirmire vehicles or destinations. See ImageCredits.md for source, license and the replacement policy when real client photography is supplied.
