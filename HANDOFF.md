# Handoff — calv-space

**Audience:** humans and other AI tools picking up this repo.  
**Read this first**, then the root `README.md` ten-minute path.

Last updated: 2026-12-29 (status: build pause — option A).

---

## What this repo is

A **content-system portfolio**, not a personal marketing site and not a full product app.

It demonstrates: reusable method → three deliberately different fictional brands → adapt for locales (zh-HK first) → score with anchored rubrics → optional neutral UI frames.

Real company names from private briefs stay **out of every file**.

---

## Current state (do not re-build the spine)

| Area | Status |
|------|--------|
| Method (`system/`) | Done — lifecycle, adaptation, locales, brief, prioritize, claims |
| Brands (Halden, Lumen Route, Folio Lane) | Done — voice, guidelines, channels, glossary, annotated strings |
| Rubrics | Done — voice, UX, **locale-quality (master)**, risk; zh-HK worked example |
| Skills (`.cursor/skills/`) | Done — stage skills + `content-mode` router + `content-adapt` |
| Cases (`work/`) | Done — Lumen irregular-ops, Halden empty+push, Folio rejection |
| Locale samples | Done — `work/locale-samples/` multi-pack Lumen alert |
| Reviewer layer | Done — `work/README.md`, `work/decision-log.md` |
| Visuals | Done — Mermaid under `docs/visuals/` |
| Preview | Done — Radix Themes under `preview/` (local `npm run dev`) |
| Locale packs zh-CN / en-HK | Done — v1 rules (not stubs) |

**Default next action:** none required. Owner chose **pause and use** (reviewer path + regression only after edits).

---

## Mental model (non-negotiable)

| Layer | Owns |
|--------|------|
| Method | Lifecycle, brief, claims, risk gates, adaptation *procedure* |
| Locale packs (`system/locales/`) | Script, lexicon, format, leaks |
| `rubrics/locale-quality.md` | Universal 1–4 for **any** language; packs supply concrete rules |
| `rubrics/zh-hk-quality.md` | **Worked example only**, not a second master |
| Brands | Voice personality (brands disagree on purpose) |
| Cases | Judgment records; source of truth for scored copy |
| Preview | Optional string placement; not the portfolio core |

**zh-CN ≠ conversion of zh-HK.** Rebuild per pack.

**Hard bans (UI):** no real logos, no brand fonts, no “looks like Company X,” no invented metrics.

---

## Where to look

| Need | Path |
|------|------|
| Reviewer walkthrough | `README.md` |
| How to read a case | `work/README.md` |
| Durable decisions | `work/decision-log.md` |
| After edits | `work/regression-checklist.md` |
| PR size / conflict rules | `docs/pr-batching.md` |
| Design system choice | `docs/visuals/design-systems.md` (Radix Themes, MIT) |
| Agent router | `.cursor/skills/content-mode/SKILL.md` |
| Multi-locale string demo | `work/locale-samples/` |

---

## How to change things

1. Branch from **latest `main`**.
2. Prefer **theme-complete** PRs (`docs/pr-batching.md`).
3. PR test plan = atomic claims; tick only what you verified on the branch.
4. After merge (or before, on the branch): run `work/regression-checklist.md` if glossary, locales, skills, cases, rubrics, or preview changed.
5. Log durable method/glossary choices in `work/decision-log.md`.
6. Update the **Current state** / **Last updated** lines in this file when the project phase changes (e.g. leave pause, add deploy).

**Regression is not a daily ritual.** No change → no need to “run regression for its own sake.”

---

## Optional future themes (only if owner asks)

- Case evaluate text explicitly names master `locale-quality` where it still only says zh-HK quality
- Second multi-pack sample (Halden or Folio)
- GitHub Pages / load preview strings from `final-strings.md`
- Automated checks **only if** preview loads files or CI must block forbidden terms

---

## Out of scope

Invented biography, client lists, real brand names, model-calling scripts as the portfolio story, full product website required to judge the writing method.

---

## Quick start for another AI

1. Read **this file**.
2. Read `README.md` reading path.
3. If editing content: `content-mode` → stage skills; score locale with `rubrics/locale-quality.md` + active pack.
4. If unsure of a past decision: `work/decision-log.md`.
5. Do not reopen the full spine unless the owner requests a new theme.
