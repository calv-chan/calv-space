# Handoff — calv-space

**Audience:** humans and other AI tools.  
**Read order:** this file → [`project-log.md`](project-log.md) (newest entries) → root `README.md` reading path if doing content work.

Last updated: 2026-12-29 (status: build pause — option A).

---

## Three memory files (same folder)

| File | Question |
|------|----------|
| **This file** | What is true **now**? |
| [`project-log.md`](project-log.md) | What happened **when**? |
| [`decision-log.md`](decision-log.md) | Which **rules still bind**? |

---

## What this repo is

A **content-system portfolio**, not a personal marketing site and not a full product app.

Method → three fictional brands → locales (zh-HK first) → rubrics → optional neutral UI frames.

Real company names from private briefs stay **out of every file**.

---

## Current state (do not re-build the spine)

| Area | Status |
|------|--------|
| Method (`system/`) | Done |
| Brands (Halden, Lumen Route, Folio Lane) | Done |
| Rubrics (incl. locale-quality master) | Done |
| Skills (`.cursor/skills/`) | Done |
| Cases + locale samples | Done |
| Visuals + Radix preview | Done |
| Locale packs zh-CN / en-HK v1 | Done |
| Tool memory (`work/memory/`) | Done |

**Default next action:** none. Owner chose **pause and use**.

---

## Mental model (non-negotiable)

| Layer | Owns |
|--------|------|
| Method | Lifecycle, brief, claims, risk, adaptation procedure |
| Locale packs | Script, lexicon, format, leaks |
| `rubrics/locale-quality.md` | Universal 1–4; packs supply concrete rules |
| `rubrics/zh-hk-quality.md` | Worked example only |
| Brands | Voice (brands disagree on purpose) |
| Cases | Scored judgment records |
| Preview | Optional placement chrome |

**zh-CN ≠ conversion of zh-HK.**  
**Hard bans:** no real logos, brand fonts, “looks like Company X,” invented metrics.

---

## Where to look

| Need | Path |
|------|------|
| Timeline | [`project-log.md`](project-log.md) |
| Binding rules | [`decision-log.md`](decision-log.md) |
| Reviewer path | root `README.md` |
| Cases how-to | `work/README.md` |
| After edits | `work/regression-checklist.md` |
| PR batching | `docs/pr-batching.md` |
| Design system | `docs/visuals/design-systems.md` |
| Agent router | `.cursor/skills/content-mode/SKILL.md` |

---

## How to change things

1. Branch from latest `main`.
2. Theme-complete PRs (`docs/pr-batching.md`).
3. Atomic test-plan claims; tick only what you verified.
4. Regression if glossary / locales / skills / cases / rubrics / preview changed.
5. **Append** `project-log.md`.
6. Durable rules → `decision-log.md`.
7. Phase change → update this file’s Last updated + Current state.

---

## Optional future themes (only if owner asks)

Case evaluate naming master locale-quality; second multi-pack sample; Pages / file-loaded preview strings; automated checks only if CI must block terms.

## Out of scope

Invented biography, client lists, real brand names, model-calling scripts as the portfolio story.

## Quick start for another AI

1. This file.
2. Newest `project-log.md` entries.
3. Content work → `content-mode` + `rubrics/locale-quality.md` + active pack.
4. Binding rule? → `decision-log.md`.
5. End of session → append project-log; update this snapshot if phase changed.
6. Do not rebuild the spine unless the owner requests a new theme.
