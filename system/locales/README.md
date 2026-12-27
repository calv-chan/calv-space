# Locale packs

Locale rules are **language-oriented and pluggable**. The method (lifecycle, prioritize, brief, claims, risk) is locale-agnostic. Each locale pack owns what changes when the reader’s language and market change.

## Active packs

| Pack | File | Status |
|------|------|--------|
| Hong Kong Traditional Chinese | [`zh-HK.md`](zh-HK.md) | Complete (v1) — primary scored locale in cases |
| Simplified Chinese (Mainland-oriented) | [`zh-CN.md`](zh-CN.md) | **v1 rules** — not a conversion of zh-HK; native review before production |
| English (Hong Kong market) | [`en-HK.md`](en-HK.md) | **v1** — source checklist + target rules for HK readers |
| Other languages | Add via template | On demand |

## What every locale pack must define

Use [`_template.md`](_template.md) when adding a pack. Minimum sections:

1. **Character set / script** — what is correct; what is a leak
2. **Lexical defaults** — preferred terms and avoid-list (with near-synonym traps)
3. **English (or source-language) retention** — when foreign terms stay
4. **Pronouns and register** — defaults; what brands may override
5. **Numbers, dates, times, currency** — local conventions
6. **Domain notes** — real usage only (travel docs, CV/MPF, etc.); no stereotypes
7. **Adaptation principles** — how this locale differs from a dump-translation

## How packs relate to brands and rubrics

- **System locale pack** = market defaults and hard constraints (script, core lexicon, formatting).
- **Brand voice/guidelines (locale-specific files)** = how *this brand* speaks in that locale.
- **Locale-quality rubric** = today `rubrics/zh-hk-quality.md` for zh-HK. Add a parallel rubric when a locale is scored in evaluate.

## Adding a locale

1. Copy `_template.md` → `xx-YY.md` (BCP 47 style where practical).
2. Fill every required section; mark unknowns explicitly rather than guessing.
3. Add a row to the table above.
4. If the locale will be scored in evaluate, add locale-quality rubric anchors for that pack.
5. Update brand packs only when that brand actually ships the locale.

## Principles that stay outside locale packs

- Adaptation vs translation (`system/adaptation.md`)
- Claims policy and risk gating
- Lifecycle and prioritization
- Brief schema (including target locale fields)
- Light regression checklist: `work/regression-checklist.md`
