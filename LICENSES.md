# Licenses

**manavportfolio-digital-pdf** is a **mixed-license, source-available** repository — it is **not open source**. Different categories of content are licensed separately. Complete verbatim primary and third-party license texts live in [`LICENSES/`](LICENSES/).

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in

## 1 · Content-level license map

| Content | License | Text | Source |
|---|---|---|---|
| Site structure, branding, portfolio copy, 8-page A4 layout & exports (`index.html`, `Manav_Tyagi_Portfolio.pdf`, `assets/pdf/Manav_Tyagi_Portfolio.pdf`, `assets/js/portfolio-data.js`, `assets/js/portfolio-render.js`, `assets/js/app.js`, `assets/css/document.css`, `assets/css/app.css`, `assets/img/mp-logo.svg`, `manav-portrait.webp`, `canopy-paws-banner.webp`, `manav-ai-banner.webp`, `wallora-card-banner.webp`) | ManavPortfolio Proprietary License | [`LICENSE`](LICENSE) · [`LICENSES/MANAVPORTFOLIO-PROPRIETARY.md`](LICENSES/MANAVPORTFOLIO-PROPRIETARY.md) | This project & sibling `My CV` / `manav-digital-cv` |
| Utility scripts & Lightfall WebGL2 backdrop (`scripts/build-pdf.mjs`, `scripts/serve.mjs`, `scripts/verify-ownership.py`, `assets/js/lightfall.js`, `assets/css/lightfall.css`) | PolyForm Noncommercial 1.0.0 | [`LICENSES/POLYFORM-NONCOMMERCIAL-1.0.0.txt`](LICENSES/POLYFORM-NONCOMMERCIAL-1.0.0.txt) | This project & [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` |
| Original design documentation & AI rules (`AGENTS.md`, `RULE-BOOK.md`) | CC BY-NC 4.0 | [`LICENSES/CC-BY-NC-4.0.txt`](LICENSES/CC-BY-NC-4.0.txt) | This project & [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` |
| Portfolio favicon (`assets/img/favicon.ico`) | CC BY-NC-ND 4.0 | [`LICENSES/CC-BY-NC-ND-4.0.txt`](LICENSES/CC-BY-NC-ND-4.0.txt) | ManavPortfolio (`manav-digital-cv`) |
| Ayushi Elevators (`assets/img/ayushi-banner.webp` & case-study content) | Excluded from ManavPortfolio licensing map | Existing terms unchanged | `My CV` / Ayushi Elevators |
| Canonical development-only `skills/` registry (122 skills) and `LICENSES/third-party/` | Their original upstream licenses | [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) · [`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md) · [`LICENSES/third-party/`](LICENSES/third-party/) | [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` & upstream repos |

The CC and PolyForm files in `LICENSES/` are the complete official texts, kept verbatim. Do not edit them.

## 2 · Compliance registry (MDB-IP-001)

| Resource | Type | Original creator | Source | License | Modified | Commercial use | Redistribution | Status |
|---|---|---|---|---|---|---|---|---|
| `index.html`, `assets/css/document.css`, `assets/css/app.css`, `assets/js/app.js`, `assets/js/portfolio-data.js`, `assets/js/portfolio-render.js` | Source code & portfolio content | Manav Tyagi (ManavPortfolio) | This project | ManavPortfolio Proprietary License | Original | Requires written permission | Noncommercial viewing / per license | Verified |
| `Manav_Tyagi_Portfolio.pdf`, `assets/pdf/Manav_Tyagi_Portfolio.pdf` | Reference & generated 8-page A4 portfolio PDFs | Manav Tyagi (ManavPortfolio) | Reference PDF supplied in workspace; generated via `scripts/build-pdf.mjs` | ManavPortfolio Proprietary License (Ayushi Elevators excluded) | Original / built from HTML | Requires written permission | Per license | Verified |
| `assets/img/mp-logo.svg` | Brand wordmark (retained, no longer used in navbar) | Manav Tyagi (ManavPortfolio) | `manav-digital-cv/assets/img/mp-logo.svg` | ManavPortfolio Proprietary License | Unmodified | Requires written permission | Restricted | Verified |
| `assets/logo/MP-digital-PDF-logo.png` | Navbar lockup logo (`MP \| DIGITAL PDF · Powered by ManavPortfolio`) | Manav Tyagi (ManavPortfolio) | Supplied in workspace | ManavPortfolio Proprietary License (confirm PDF document-icon motif provenance before external redistribution) | Unmodified | Requires written permission | Restricted | Verified |
| `assets/img/favicon.ico` | Favicon | Manav Tyagi (ManavPortfolio) | `manav-digital-cv/assets/img/favicon.ico` | CC BY-NC-ND 4.0 | Unmodified | No commercial use | Unmodified with attribution | Verified |
| `assets/img/manav-portrait.webp` | Author portrait | Manav Tyagi (ManavPortfolio) | `My CV/Images/profile/manav-portrait.webp` | ManavPortfolio Proprietary License | Unmodified | Requires written permission | Restricted | Verified |
| `assets/img/canopy-paws-banner.webp`, `assets/img/manav-ai-banner.webp`, `assets/img/wallora-card-banner.webp` | Featured case-study banners | Manav Tyagi (ManavPortfolio) | `My CV/Images/img-case-study/banner/` | ManavPortfolio Proprietary License | Unmodified | Requires written permission | Restricted | Verified |
| `assets/img/ayushi-banner.webp` | Featured case-study banner (Ayushi Elevators) | Ayushi Elevators / Manav Tyagi | `My CV/Images/img-case-study/banner/ayushi-banner.webp` | **Excluded from licensing map** — existing terms unchanged | Unmodified | Existing terms | Existing terms | Excluded / Noted |
| `assets/js/lightfall.js`, `assets/css/lightfall.css` | WebGL2 shader backdrop | Manav Tyagi (ManavPortfolio) | `skills/lightfall/references/` (`MP-Design-Rull-Book` @ `95bde24`) | PolyForm Noncommercial 1.0.0 (ownership confirmation noted in `THIRD-PARTY-LICENSES.md`) | Unmodified | Requires separate license | Noncommercial with notice | Verified |
| `scripts/build-pdf.mjs`, `scripts/serve.mjs` | Zero-dependency Node.js scripts | Manav Tyagi (ManavPortfolio) | This project | PolyForm Noncommercial 1.0.0 | Original | Requires separate license | Noncommercial with notice | Verified |
| `scripts/verify-ownership.py` | Ownership marker script | Manav Tyagi (ManavPortfolio) | `MP-Design-Rull-Book/scripts/verify-ownership.py` @ `95bde24` | PolyForm Noncommercial 1.0.0 | Unmodified | Requires separate license | Noncommercial with notice | Verified |
| `skills/` + `skills-lock.json` (122 skills, dev-only) | AI agent skills | Various — see `THIRD-PARTY-NOTICES.md` & `skills-lock.json` | [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` | Mixed per-skill upstream licenses + ManavPortfolio originals | Unmodified | Per individual skill license | Exclude from public web deploy | Verified (see `LICENSE-REVIEW-REQUIRED` items in `THIRD-PARTY-LICENSES.md`) |
| `LICENSES/third-party/` (15 files) | Upstream license texts | Respective upstream projects | [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` | Verbatim upstream texts | Unmodified | N/A (license records) | Retain intact | Verified |
| `https://manavportfolio.in/Images/logo/index-hero-img.webp` | Remote OG/Twitter meta image reference | Manav Tyagi (ManavPortfolio) | https://manavportfolio.in/ | ManavPortfolio Proprietary / CC BY-NC-ND 4.0 | Referenced only | Requires written permission | Not bundled locally | Verified |

## 3 · Precedence

1. **Third-party material** keeps its upstream license and attribution. Nothing in this repository relicenses it.
2. **Ayushi Elevators** remains excluded from the ManavPortfolio licensing map under its existing terms.
3. **Original material** follows the content-specific license in the table above.
4. **Anything not covered** falls under the root [`LICENSE`](LICENSE) (ManavPortfolio Proprietary License).
5. `MP-OWNER-MARKER` notices identify the owner of a file. They do not remove or narrow any right granted by an applicable license.

## 4 · Required Notice (PolyForm Noncommercial 1.0.0)

```text
Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)
```

## 5 · Attribution (CC BY-NC 4.0)

```text
Manav Tyagi - MP-Design-Rull-Book / manavportfolio-digital-pdf - https://manavportfolio.in
Licensed CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)
Changes were made (if any).
```

## 6 · Manual ownership / license review (`LICENSE-REVIEW-REQUIRED`)

Inherited items from the canonical `skills/` registry requiring manual verification before external redistribution or commercial licensing are recorded in [`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md) (including `skills/seo-content-brief/LICENSE.txt`, `skills/unslop/`, `skills/hallmark/references/themes/*.jpg`, `skills/geo-optimizer/` `Stack Sans` woff2 fonts, reel-derived skills, and `skills/lightfall/`).

## 7 · Commercial licensing

Contact **Manav Tyagi** at [contact@manavportfolio.in](mailto:contact@manavportfolio.in) or https://manavportfolio.in.
