---
name: content-evaluate
description: Score draft + adaptation with the four rubrics. Use before treating copy as final.
disable-model-invocation: true
---

# content-evaluate

## When to use
Required languages are drafted.

## Procedure
1. Read all four rubrics in `rubrics/`.
2. Score **voice fit**, **UX writing**, **locale quality**, and **risk** independently (1–4).
3. For **locale quality**, use the **master** rubric `rubrics/locale-quality.md` with the **active locale pack** (`system/locales/<locale>.md`). Score **each target locale separately**. Optional worked example for zh-HK: `rubrics/zh-hk-quality.md` (illustrations only, not a second system).
4. Any locale quality ≤ 2 **blocks that locale**. Risk ≤ 2 **blocks release**.
5. Note specific phrases that support or undermine each score.
6. If scores require revision, send back to draft/adapt before audit.
7. High scores never clear a prioritize **human-review** flag.

## Paths to read
- `rubrics/voice-fit.md`
- `rubrics/ux-writing.md`
- `rubrics/locale-quality.md` (master)
- `rubrics/zh-hk-quality.md` (zh-HK worked example only)
- `rubrics/risk.md`
- `system/locales/<target>.md` and `system/locales/README.md`
- Brand voice + guidelines (including locale-specific files when present)
- Current source + target locale copy
