# Revise & Audit

## Revision

No score-driven rewrite required (all scores 4). Minor polish only:

- Secondary button does not invent a desk number or map we do not have.
- In-app duration stays approximate (“about 2 hours 40 minutes” / 「約 2 小時 40 分」).
- Rejected alternatives documented in `05-evaluate.md` (not shipped).

## Audit checklist

| Check | Result |
|-------|--------|
| Glossary drift | None. connection / 轉機, transfer desk / 轉機櫃台, app / 應用程式 consistent. |
| Mismatched siblings | Push, in-app, and buttons use the same action pair. |
| Leftover source language | None unexpected. |
| Simplified leaks | None in zh-HK surfaces. |
| Tone actually adapted | Yes — structure retained; lexicon/register are HK + Lumen, not linear translation. |
| Master locale-quality | Evaluated with `rubrics/locale-quality.md` + zh-HK pack (not a separate competing rubric). |
| Human-review flag | **Still required** — scores did not clear prioritize. |

## Decisions for log

- No new glossary entries required.
- Human review still required before production-final.
