# Light regression checklist

Use **after** changes to glossary, locale packs, skills, cases, rubrics, or preview strings.  
**No change → skip.**

## Checklist

1. **Terms** — Folio **職位空缺** where preferred; not 職缺 as default.
2. **No real brands** — No real company names/logos/metrics.
3. **Risk / human review** — Scores do not clear prioritize human-review flags.
4. **Skills** — Evaluate points at `rubrics/locale-quality.md` master.
5. **Locales** — zh-CN not described as conversion of zh-HK.
6. **Lumen evaluate** (if touched) — master locale-quality named; rejected alternatives present if this depth PR merged.
7. **Preview** (if touched) — smoke `npm run dev`.
8. **Memory** — Single root `HANDOFF.md`; logs only under `work/memory/`.

## Golden path (optional)

1. Lumen case end-to-end, especially `05-evaluate.md`.
2. Spot-check Halden + Folio final-strings.
3. Skim `work/locale-samples/`.
