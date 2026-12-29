# Decision log (glossary and method)

Durable choices that still bind. Newest first.

Chronology: [`project-log.md`](project-log.md). Current snapshot: [`handoff.md`](handoff.md).

---

## 2026-12-29 — Memory under `work/memory/`

| Field | Entry |
|-------|-------|
| **Decision** | Keep **three roles**; house them in `work/memory/`; thin root `HANDOFF.md` pointer |
| **Reason** | Snapshot ≠ timeline ≠ binding rules; one folder for discovery |
| **Avoid** | Single mega-log; scattering memory across random paths |
| **Touched** | `work/memory/*`, root `HANDOFF.md` |
| **Does not change** | Content method, cases, rubrics |

---

## 2026-12-29 — Handoff + project log as static tool memory

| Field | Entry |
|-------|-------|
| **Decision** | Maintain three memories: handoff (now), project-log (timeline), decision-log (binding rules) |
| **Reason** | Tools need recoverable history and optimization signal |
| **Avoid** | Full chronology only in handoff; skipping project-log on merges |
| **Touched** | Memory files, README |
| **Does not change** | Content method, cases, rubrics |

---

## 2026-12-27 — Master locale-quality rubric

| Field | Entry |
|-------|-------|
| **Decision** | One **master** locale-quality rubric; packs hold conventions; `zh-hk-quality.md` = worked example |
| **Reason** | Avoid parallel full rubrics per language |
| **Avoid** | Competing score systems; zh-CN as conversion of zh-HK |
| **Touched** | `rubrics/locale-quality.md`, samples, skills |
| **Does not change** | Existing case numeric scores; Risk/Voice/UX |

---

## 2026-12-27 — Locale packs zh-CN and en-HK to v1

| Field | Entry |
|-------|-------|
| **Decision** | zh-CN and en-HK are **v1 rule packs**; zh-CN is not a conversion of zh-HK |
| **Reason** | Multi-locale needs real conventions |
| **Avoid** | Find-replace Traditional→Simplified; MPF/HKD on Mainland-only surfaces |
| **Touched** | `system/locales/zh-CN.md`, `en-HK.md` |
| **Does not change** | Cases remain zh-HK-first |

---

## 2026-12-26 — UI chrome: Radix Themes + hard bans

| Field | Entry |
|-------|-------|
| **Decision** | Preview uses **Radix Themes** (MIT). Hard bans: no real logos, brand fonts, “looks like Company X.” |
| **Reason** | Neutral chrome without ecosystem-locked or real-brand cloning |
| **Avoid** | Polaris for general portfolio; Airbnb token packs; proprietary brand type |
| **Touched** | `docs/visuals/design-systems.md`, `preview/` |
| **Does not change** | Method and brand copy as source of truth |

---

## 2026-12-25 — Folio Lane: open roles zh-HK term

| Field | Entry |
|-------|-------|
| **Decision** | Prefer **職位空缺** over **職缺** |
| **Reason** | Common HK product/job-board fuller form |
| **Avoid** | 職缺 as preferred default |
| **Touched** | Folio glossary, annotated strings, case/preview when present |
| **Does not change** | EN “open roles” |

---

## Template

| Field | Entry |
|-------|-------|
| **Decision** | |
| **Reason** | |
| **Avoid** | |
| **Touched** | |
| **Does not change** | |
