<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# ManavPortfolio Digital PDF

8-page A4 dark-mode Digital Portfolio PDF for **Manav Tyagi, UI/UX Designer** — live at [manavportfolio.in/digital-pdf/](https://manavportfolio.in/digital-pdf/), recreating [`Manav_Tyagi_Portfolio.pdf`](Manav_Tyagi_Portfolio.pdf) as an interactive, print-faithful web viewer and downloadable A4 PDF with zero npm dependencies.

## Project structure

This portfolio is the hub of four linked projects under the `manavportfolio.in` domain:

- **My CV/** — the portfolio website itself at `https://manavportfolio.in/`. Source lives here; case studies, design systems, and the shared UI engine are managed in this repository.
- **manav-digital-cv/** — the digital CV, live at `https://manavportfolio.in/cv/`. Its `index.html` declares `https://manavportfolio.in/cv/` as the canonical/OG URL and links back to the portfolio root. It is also linked from the portfolio's `index.html`, `contact.html`, `projects.html`, and the shared nav in `js/common-ui.js` (button `/cv/`).
- **The Design Log/** — the design blog, live at `https://manavportfolio.in/blogs/`. Its `sitemap.xml` and `robots.txt` reference `https://manavportfolio.in/blogs/`, and the nav/footer link back to the portfolio. It is also linked from the portfolio's navigation (button `/blogs/`).
- **manavportfolio-digital-pdf/** — the digital PDF, live at `https://manavportfolio.in/digital-pdf/`. Its `index.html` declares `https://manavportfolio.in/digital-pdf/` as the canonical URL and links back to the portfolio root. It is also linked from the portfolio's `index.html`, `contact.html`, `projects.html`, and the shared nav in `js/common-ui.js` (button `/digital-pdf/`). The PDF download works the same way as `manav-digital-cv`: a `download` attribute on the `<a>` tag triggers a browser save of the A4 PDF.

The portfolio (`My CV`) links out to Digital CV, Blog, and Digital PDF from `index.html`, `contact.html`, `projects.html`, and the shared navigation in `js/common-ui.js` (`/cv/` + `/blogs/` + `/digital-pdf/` buttons).

## Pages (8 × A4)

1. **01 / 08 · Cover** — Hero title, portrait card, 4 KPI cards (`3.5+`, `+140%`, `+22%`, `120+`), contact info, and quick links
2. **02 / 08 · Profile & Method** — Bio, Primary Focus, Working Model, 3 methodology pillars, portfolio scope note
3. **03 / 08 · Experience** — Techfleek Technologies, BharatEarns / Evoluto Solutions, Ayushi Elevators
4. **04 / 08 · Capabilities** — 6 skill category cards, primary tools, engineering fluency note
5. **05 / 08 · Selected Work** — 4 featured case studies with preview banners (Ayushi Elevators, Canopy Paws, Manav A.I., Wallora)
6. **06 / 08 · Project Archive** — 18 linked case-study cards (`01`–`18`) and archive note
7. **07 / 08 · Credentials** — B.Tech, Diploma, and 5 verified Google / IBM / Credly certification bundles
8. **08 / 08 · References & Contact** — 3 leadership endorsements and 6-card contact CTA

## Scripts

Requires Node.js 18+ (no `npm install`; zero npm dependencies).

```bash
npm start            # local preview server (http://127.0.0.1:8787/)
npm run serve        # same as npm start (supports --port=9000)
npm run build        # print index.html via headless Chrome → assets/pdf/Manav_Tyagi_Portfolio.pdf
```

All app paths are root-absolute (`/assets/...`), so serve the project root directly. The original [`Manav_Tyagi_Portfolio.pdf`](Manav_Tyagi_Portfolio.pdf) at the repository root is kept untouched as the design reference.

## Rule Book & Skills

This project follows [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) (synced at `95bde24`).

- Workspace rules & mandatory IP rule **MDB-IP-001**: [`AGENTS.md`](AGENTS.md)
- Rule book reference & sync commands: [`RULE-BOOK.md`](RULE-BOOK.md)
- Managed skill registry: `skills/` (122 skills) and [`skills-lock.json`](skills-lock.json) — development-only; exclude from public web deployment.
- Ownership marker check: `python3 scripts/verify-ownership.py`

## Repository layout

```text
manavportfolio-digital-pdf/
├── index.html                  # Digital Portfolio PDF viewer (also print source)
├── Manav_Tyagi_Portfolio.pdf   # Reference 8-page A4 portfolio PDF
├── package.json                # Convenience scripts (no dependencies)
├── assets/
│   ├── css/                    # document.css (A4 print/preview), app.css, lightfall.css
│   ├── img/                    # mp-logo.svg, favicon.ico, portrait, 4 featured banners
│   ├── logo/                   # MP-digital-PDF-logo.png (navbar lockup)
│   ├── js/                     # portfolio-data.js, portfolio-render.js, lightfall.js, app.js
│   └── pdf/                    # Built Manav_Tyagi_Portfolio.pdf (download target)
├── scripts/
│   ├── serve.mjs               # Zero-dependency no-store static server
│   ├── build-pdf.mjs           # Headless Chrome HTML → 8-page A4 PDF build
│   └── verify-ownership.py     # MP-OWNER-MARKER checker / stamper
├── skills/                     # 122 canonical skills from MP-Design-Rull-Book (dev only)
├── skills-lock.json            # Skill provenance lock
├── LICENSES/                   # Primary + 15 third-party upstream license texts
├── LICENSE · NOTICE · LICENSES.md
├── THIRD-PARTY-NOTICES.md · THIRD-PARTY-LICENSES.md
├── AGENTS.md · RULE-BOOK.md · CODEOWNERS
└── README.md
```

## Licensing

Mixed-license, source-available repository — not open source. Original portfolio content, layout, branding, and curation are licensed under the [ManavPortfolio Proprietary License](LICENSE). Utility scripts and the Lightfall backdrop carry PolyForm Noncommercial 1.0.0; original rules and docs carry CC BY-NC 4.0; the favicon is CC BY-NC-ND 4.0; **Ayushi Elevators is excluded from the ManavPortfolio licensing map**; third-party skills under `skills/` keep their respective upstream licenses.

See [`LICENSES.md`](LICENSES.md), [`NOTICE`](NOTICE), [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md), and [`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md).

Copyright © 2026 Manav Tyagi · https://manavportfolio.in · contact@manavportfolio.in

---

**Also available at:** `https://manavportfolio.in/portfolio-pdf/`
