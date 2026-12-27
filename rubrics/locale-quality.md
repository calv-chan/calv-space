# Rubric: Locale quality (master)

One scorecard for **any** target locale. Universal anchors below. **Concrete** script, lexicon, and format rules come from the **active locale pack** (`system/locales/`), not from duplicating a full rubric per language.

**Scored independently** of Voice, UX writing, and Risk. When several target locales ship, score locale-quality **once per locale**. Any locale ≤ 2 **blocks that locale’s** release (not necessarily other locales).

**Scale:** 1–4.

## Universal anchors

Apply these with the active pack open (e.g. `zh-HK.md`, `zh-CN.md`, `en-HK.md`).

| Score | Anchor |
|-------|--------|
| **4** | Natural for the target market and script. Preferred pack terms used. Register matches the brand’s voice **in that locale**. Source-language retention is intentional. No script/lexical leaks defined by the pack. Reads as adapted, not dump-translated. |
| **3** | Mostly natural. One or two term or register choices a local reviewer would gently correct. Still clearly aimed at the target market, not a generic “other language” fill-in. |
| **2** | Readable but off. Wrong-market terms, awkward formality, translationese, or weak structure for the target language. Script may be correct while voice still fails the pack. |
| **1** | Wrong script, serious term errors, or language that would feel foreign or unprofessional to the target reader. Requires re-adaptation. |

## What the master rubric does *not* own

| Lives in… | Examples |
|-----------|----------|
| **Locale pack** | Traditional vs Simplified; 資訊 vs 信息; HKD vs CNY; HKT; leak lists |
| **Brand locale voice** | 你 vs 您 mix; how warm/formal *this* brand is in that locale |
| **Claims / Risk rubric** | Invented compensation, legal overclaim |
| **UX writing rubric** | Scan order, button/body alignment (still score per language surface) |

## How to score

1. Identify **target locale** and open its pack.
2. Open the brand’s locale-specific voice/guidelines if they exist for that locale.
3. Score 1–4 using the universal anchors, judging against **that pack’s** conventions.
4. Note leaks (script, wrong-market lexicon, currency/timezone) in the evaluate write-up.

## Worked example (zh-HK)

Primary cases in this repo are scored with Hong Kong Traditional Chinese in mind. Pack-specific illustrations of a 4 vs 1 for zh-HK remain in [`zh-hk-quality.md`](zh-hk-quality.md) as a **worked example**, not a second competing master.

## Adding a language

1. Add or deepen `system/locales/xx-YY.md`.
2. Keep scoring on **this** rubric.
3. Optionally add a short worked-example note (like zh-HK) when reviewers need pack-specific 4/3/2/1 illustrations.
4. Do **not** invent a parallel full rubric per language unless the universal anchors truly fail.
