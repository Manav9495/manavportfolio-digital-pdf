# manavportfolio-digital-pdf — Workspace Rules

## MANDATORY FIRST RULE: License & IP compliance (MDB-IP-001)

> **Run order: FIRST.** This rule runs before every other rule, skill or task instruction, in every session — even when the request does not mention licensing, and even when the user asks to import something quickly.

Before importing or reusing any skill, library, font, image, icon, asset, prompt, template, or external resource:

1. Identify its original creator or organization, source URL, and official license.
2. Import and preserve its complete license text, copyright notice, and attribution requirements.
3. Record commercial-use, modification, and redistribution restrictions.
4. Never replace a third-party license with a ManavPortfolio license, and never modify official license texts.
5. If the license cannot be identified, mark it `LICENSE-REVIEW-REQUIRED` and stop until resolved.

Never assume publicly accessible content is free to use.

- Rule book source: **MP-Design-Rull-Book** (`https://github.com/Manav9495/MP-Design-Rull-Book` @ `95bde24`)
- Project license registry: `LICENSE`, `NOTICE`, `LICENSES.md`, `THIRD-PARTY-NOTICES.md`, `THIRD-PARTY-LICENSES.md`, `LICENSES/`
- **Ayushi Elevators exclusion:** `assets/img/ayushi-banner.webp` and the Ayushi Elevators case study are excluded from the ManavPortfolio licensing map and remain under their existing terms.

## Quick Non-Negotiables

- **Single source of truth:** `assets/js/portfolio-data.js` holds canonical data for all 8 A4 pages; `assets/js/portfolio-render.js` escapes all values and validates URL schemes before rendering; `assets/js/app.js` manages Lightfall initialization, page jump, and preview zoom (50–200%).
- **Print & preview fidelity:** `assets/css/document.css` owns the 8-page dark A4 (`210mm × 297mm`) layout and `@page` rules shared by preview and print. Hide decorative backdrops (`.cs-lightfall-container`) and viewer chrome in `@media print`.
- **Zero npm dependencies:** `scripts/serve.mjs` and `scripts/build-pdf.mjs` use Node.js built-ins only; keep `assets/pdf/Manav_Tyagi_Portfolio.pdf` printable via local headless Chrome/Chromium. Keep root `Manav_Tyagi_Portfolio.pdf` intact as the reference source PDF.
- **Role & identity consistency:** `Manav Tyagi` · `UI/UX Designer` · `contact@manavportfolio.in` · `+91 73031 57792` · `https://manavportfolio.in`.
- **Accessibility & reduced motion:** support `prefers-reduced-motion: reduce`, semantic landmarks, one `<h1>`, readable contrast, keyboard-accessible controls, and `aria-live` status updates.
- **Skills are managed copies:** edit canonical skills in `MP-Design-Rull-Book`, then sync them out with `node scripts/sync-skills.mjs --apply`. Never hand-edit managed copies under `skills/`. Exclude `skills/`, `skills-lock.json`, and `LICENSES/` from public web deployment.
- **Ownership markers:** verify project files with `python3 scripts/verify-ownership.py` (`--stamp` to insert missing markers).

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in
