# Light regression checklist

Use **after** changes to **glossary, locale packs, skills, cases, rubrics, or preview strings**.  
**No pending change → no need to run this** for its own sake.

## When to run

| Change type | Run |
|-------------|-----|
| Glossary / preferred terms | Yes |
| Locale packs or adaptation.md | Yes |
| Locale-quality master or worked examples | Yes |
| `.cursor/skills/` paths or stage names | Yes |
| Case final-strings | Yes |
| Preview copy | Smoke preview |
| Memory-only / docs-only with no term paths | Optional |

## Checklist

1. **Terms** — Glossary preferred forms appear in case zh-HK (and preview if inlined). Example: Folio **職位空缺**, not 職缺 as preferred.
2. **No real brands** — No real company names, logos, or client metrics.
3. **Risk / human review** — Cases still state Risk ≤ 2 blocks; scores do not clear prioritize human-review.
4. **Skills** — Point at `rubrics/locale-quality.md` (master) and real `system/locales/` paths.
5. **Locales** — zh-HK primary unless a case says otherwise; zh-CN is not a conversion of zh-HK.
6. **Locale quality** — Evaluate skill names the **master** rubric.
7. **Preview** (if touched) — three surfaces; zh-HK default; Folio 職位空缺.
8. **Memory** (if phase changed) — `work/memory/handoff.md` Last updated / Current state accurate; project-log appended.

## Golden path (optional, ~15 min)

1. `work/lumen-route-irregular-ops/` end-to-end.
2. Spot-check Halden and Folio `final-strings.md`.
3. Skim `work/locale-samples/lumen-connection-alert.md`.
4. Skim `content-mode` against `system/lifecycle.md`.

## Automated tests later only if

Preview loads strings from files, CI must block forbidden terms, or scripts run the lifecycle.
