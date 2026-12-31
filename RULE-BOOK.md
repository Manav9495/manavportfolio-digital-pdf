# Rule Book

This project follows the central **Manav Design Rule Book**.

**Repository:** https://github.com/Manav9495/MP-Design-Rull-Book (synced at `95bde24`)  
**Copyright:** © 2026 Manav Tyagi · https://manavportfolio.in · contact@manavportfolio.in  
**Maintained by:** ManavPortfolio.in

## What the Rule Book provides

- Licensing & IP compliance rule **MDB-IP-001** (`LICENSE`, `NOTICE`, `LICENSES.md`, `THIRD-PARTY-NOTICES.md`, `THIRD-PARTY-LICENSES.md`, `LICENSES/`).
- The canonical skill registry consumed by this project (`skills/`, 122 skills in sync, with `skills-lock.json`).
- Repository ownership protection (`CODEOWNERS`).
- Ownership marker verification (`scripts/verify-ownership.py`).
- Design standards, Liquid Glass UI rules, Unslop quality rules, accessibility guidelines, and SEO/AI discovery guidance.

## Syncing skills

The rule book is the single source of truth. Run from the `MP-Design-Rull-Book` folder:

```bash
node scripts/sync-skills.mjs --projects="/Users/manavtyagi/Documents/manavportfolio" "manavportfolio-digital-pdf"          # read-only check
node scripts/sync-skills.mjs --apply --projects="/Users/manavtyagi/Documents/manavportfolio" "manavportfolio-digital-pdf"  # push updates from book
```

Do not hand-edit managed copies under `skills/`. Edit canonical skills in `MP-Design-Rull-Book` and sync out.

## Verifying ownership markers

```bash
python3 scripts/verify-ownership.py          # check all files
python3 scripts/verify-ownership.py --stamp  # insert missing markers
```

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in
