# Light regression checklist

Use after changes to **glossary, locale packs, skills, cases, or preview strings**. This is a manual checklist, not an automated test framework.

## When to run

| Change type | Run |
|-------------|-----|
| Glossary / preferred terms | Yes |
| Locale packs or adaptation.md | Yes |
| `.cursor/skills/` paths or stage names | Yes |
| Case final-strings | Yes |
| Preview copy | Smoke preview |
| Rubric anchor wording only | Optional |

## Checklist

1. **Terms** — Glossary preferred forms appear in case zh-HK (and preview if inlined). Example: Folio **職位空缺**, not 職缺 as preferred.
2. **No real brands** — No real company names, logos, or client metrics in any file.
3. **Risk / human review** — Cases still state that Risk ≤ 2 blocks and scores do not clear a prioritize human-review flag.
4. **Skills** — `content-mode` and stage skills still point at real paths under `system/`, `brands/`, `rubrics/`, `work/`.
5. **Locales** — zh-HK remains the scored primary locale unless a new case says otherwise; zh-CN is not described as a conversion of zh-HK.
6. **Preview** (if touched) — `npm run dev`; three surfaces; zh-HK default; Folio shows 職位空缺.

## Golden path (optional, ~15 min)

1. Open `work/lumen-route-irregular-ops/` end-to-end (prioritize → audit).
2. Spot-check Halden and Folio `final-strings.md`.
3. Skim `.cursor/skills/content-mode/SKILL.md` against `system/lifecycle.md` stages.

## When a real test framework becomes worth it

Build automated checks only when one of these is true:

- Preview (or another app) **loads strings from files** and can break silently
- CI should fail if forbidden terms (real brand names, 职缺 as preferred, etc.) reappear
- Scripts execute the lifecycle instead of humans following skills

Until then, this checklist + PR test plans are enough.
