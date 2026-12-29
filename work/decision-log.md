# Decision log (glossary and method)

Record durable choices that change source-of-truth language or process. Newest first.

For **chronology** (what happened when), use [`project-log.md`](project-log.md). For **current snapshot**, use [`../HANDOFF.md`](../HANDOFF.md).

---

## 2026-12-29 — Handoff + project log as static tool memory

| Field | Entry |
|-------|-------|
| **Decision** | Maintain three memories: `HANDOFF.md` (now), `project-log.md` (timeline), `decision-log.md` (binding rules) |
| **Reason** | Tools need recoverable history and optimization signal, not only a state snapshot |
| **Avoid** | Stuffing full chronology into HANDOFF; skipping project-log on merges |
| **Touched** | `HANDOFF.md`, `work/project-log.md`, README |
| **Does not change** | Content method, cases, rubrics |

---

## 2026-12-27 — Master locale-quality rubric

| Field | Entry |
|-------|-------|
| **Decision** | One **master** locale-quality rubric for all languages; locale packs hold conventions/restrictions; `zh-hk-quality.md` becomes a worked example |
| **Reason** | Avoid parallel full rubrics per language; matches “universal method + local constraints” architecture |
| **Avoid** | Separate competing score systems per locale; treating zh-CN as conversion of zh-HK |
| **Touched** | `rubrics/locale-quality.md`, `rubrics/zh-hk-quality.md`, `work/locale-samples/`, score-card visual, locales README |
| **Does not change** | Existing case numeric scores; Risk/Voice/UX rubrics |

---

## 2026-12-27 — Locale packs zh-CN and en-HK to v1

| Field | Entry |
|-------|-------|
| **Decision** | Promote `zh-CN` and `en-HK` from stubs to **v1 rule packs**; zh-CN is not a conversion of zh-HK |
| **Reason** | Multi-locale architecture needs real conventions for reviewers; primary scored cases remain zh-HK |
| **Avoid** | Treating Simplified as find-replace Traditional; assuming MPF/HKD on Mainland-only surfaces |
| **Touched** | `system/locales/zh-CN.md`, `en-HK.md`, `README.md`, `system/adaptation.md`, `work/regression-checklist.md` |
| **Does not change** | Existing case scores; zh-HK pack; brand EN/zh-HK files until a brand ships zh-CN |

---

## 2026-12-26 — UI chrome: Radix Themes + hard bans

| Field | Entry |
|-------|-------|
| **Decision** | Optional UI previews use **Radix Themes** (`@radix-ui/themes`, MIT). Hard bans: no real logos, no brand fonts, no “looks like Company X.” |
| **Reason** | Neutral, themeable chrome for string-in-context frames without ecosystem-locked licenses (e.g. Polaris) or real-brand visual cloning |
| **Avoid** | Polaris for general portfolio; Airbnb token packs; proprietary brand typefaces; real company logos/wordmarks |
| **Touched** | `docs/visuals/design-systems.md`, `preview/` scaffold |
| **Does not change** | Content method in `system/`; brand voice in `brands/`; cases remain source of truth for strings |

---

## 2026-12-25 — Folio Lane: open roles zh-HK term

| Field | Entry |
|-------|-------|
| **Decision** | Prefer **職位空缺** over **職缺** for “open roles / open positions” |
| **Reason** | Fuller form matches common Hong Kong product and job-board wording; clearer for mixed-register UI |
| **Avoid** | 職缺 as default label (keep as avoid column, not preferred) |
| **Touched** | `brands/folio-lane/glossary.md`, `annotated-strings.md`, `voice.zh-HK.md`; Folio case files when present |
| **Does not change** | EN “open roles”; other Folio terms (檔案, 未獲選) |

---

## Template for future entries

| Field | Entry |
|-------|-------|
| **Decision** | |
| **Reason** | |
| **Avoid** | |
| **Touched** | |
| **Does not change** | |
