# Project log — chronological memory

**Purpose:** Static timeline for humans and AI tools — what happened, when, why, what to read next.  
Use this to **pick up context**, **recover from confusion**, and **evaluate** whether workflow, scaffolding, assets, or scope should change.

| Log | Role |
|-----|------|
| **This file** | Chronology: sessions, PRs, phase shifts, experiments |
| [`decision-log.md`](decision-log.md) | Normative decisions that still bind (glossary, architecture) |
| [`../HANDOFF.md`](../HANDOFF.md) | **Current** snapshot only (overwrite state here, don’t duplicate full history) |

**Newest first.** Times are **HKT (UTC+8)** unless noted. Approximate times OK when exact minute is unknown.

---

## How to append (required for tools and humans)

After any meaningful merge, phase change, or aborted experiment, **add a new block at the top** (below this section):

```markdown
## YYYY-MM-DD HH:MM HKT — short title

| Field | Entry |
|-------|-------|
| **Phase** | e.g. building / pause / optimize / recover |
| **Actor** | human / tool name / both |
| **Done** | What landed (PRs, files, decisions) |
| **Not done / deferred** | Explicit non-goals this session |
| **Why** | Intent in one or two lines |
| **Artifacts** | Paths, PR numbers |
| **Follow-up** | Next action or “none — pause” |
| **Rollback hint** | How to undo or what still binds if this was a mistake |
```

Also:

1. If the decision still binds → add/update [`decision-log.md`](decision-log.md).
2. If **current phase** changed → update `HANDOFF.md` “Last updated” + “Current state” / default next action.
3. If glossary/locales/skills/cases/preview changed → run [`regression-checklist.md`](regression-checklist.md).

---

## 2026-12-29 ~21:55 HKT — Handoff + project log as static memory

| Field | Entry |
|-------|-------|
| **Phase** | pause (option A) + documentation |
| **Actor** | human + assistant |
| **Done** | `HANDOFF.md`; this **project-log**; README/decision-log/regression links; clarify regression only after changes |
| **Not done / deferred** | New cases, deploy, automated tests |
| **Why** | Other tools need repo-native memory (timeline + state), not chat history |
| **Artifacts** | `HANDOFF.md`, `work/project-log.md`, PR `feat/agent-handoff` |
| **Follow-up** | Merge handoff PR; keep appending here on later sessions |
| **Rollback hint** | Delete/revert handoff files; spine content unchanged |

---

## 2026-12-29 ~17:40 HKT — Confirm #13 on main; choose pause (A)

| Field | Entry |
|-------|-------|
| **Phase** | pause |
| **Actor** | human + assistant |
| **Done** | Verified master locale-quality, samples, skills, pr-batching on `main`; owner selected **A — pause and use** |
| **Not done / deferred** | Case hygiene PR, second sample, Pages |
| **Why** | Spine complete enough to review |
| **Artifacts** | PR #13 merged earlier same day on remote |
| **Follow-up** | README reading path; no forced regression |
| **Rollback hint** | N/A |

---

## 2026-12-27 — Master locale-quality + skills batch (PR #13)

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | `rubrics/locale-quality.md` master; `zh-hk-quality.md` → worked example; `work/locale-samples/`; `content-evaluate` / `content-adapt` / content-mode updates; `docs/pr-batching.md`; theme-complete batching policy |
| **Not done / deferred** | Full zh-CN scored case |
| **Why** | One quality rubric for all languages; packs hold conventions |
| **Artifacts** | PR #13 |
| **Follow-up** | Pause or optional case-text hygiene |
| **Rollback hint** | Revert #13; decision still recorded in decision-log |

---

## 2026-12-27 — Locale packs zh-CN / en-HK v1

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | zh-CN and en-HK promoted from stubs; adaptation pairing; `work/regression-checklist.md` introduced |
| **Not done / deferred** | Native production sign-off for zh-CN |
| **Why** | Multi-locale architecture needs real rules |
| **Artifacts** | `system/locales/zh-CN.md`, `en-HK.md` |
| **Follow-up** | Master locale-quality PR |
| **Rollback hint** | Packs can slim to stub status; cases remain zh-HK |

---

## 2026-12-26 — Radix preview + polish; Node smoke on owner machine

| Field | Entry |
|-------|-------|
| **Phase** | building (optional UI) |
| **Actor** | human + assistant |
| **Done** | `preview/` scaffold; hard bans; zh-HK default locale; distinct surfaces; local Node 18 path for Monterey Intel |
| **Not done / deferred** | Deploy / Pages |
| **Why** | String-in-context without Company X chrome |
| **Artifacts** | `preview/`, PRs #10–#11 area |
| **Follow-up** | Locale pack depth |
| **Rollback hint** | Remove `preview/`; content system independent |

---

## 2026-12-25 — Cases, reviewer layer, visuals, 職位空缺, conflict repairs

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | Channel depth; Halden + Folio cases; reviewer layer; Mermaid visuals; Folio **職位空缺**; conflict-free resolve branches when README corrupted |
| **Not done / deferred** | Public marketing site |
| **Why** | Complete original PR sequence for portfolio spine |
| **Artifacts** | `work/*` cases, `docs/visuals/`, brand Folio glossary |
| **Follow-up** | Preview / locales |
| **Rollback hint** | Prefer 職位空缺 remains in decision-log even if files revert |

---

## 2026-12 (earlier) — Spine through system core + Lumen case + multi-locale + content-mode

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | Repo rename path to **calv-space**; system + three brands; Lumen irregular-ops case; multi-locale architecture; content-mode router skill |
| **Not done / deferred** | At the time: later cases, visuals, preview |
| **Why** | Method vs brand separation; GitHub PR workflow as portfolio signal |
| **Artifacts** | PRs #1–#4 area; `system/`, `brands/`, `.cursor/skills/` |
| **Follow-up** | Channel depth + more cases |
| **Rollback hint** | Entire spine is the product; don’t delete without owner intent |

---

## Using this log for optimization reviews

When evaluating workflow, scaffolding, assets, or scope:

1. Scan **Phase** and **Follow-up** columns for thrash (build ↔ revert loops).
2. Compare **Done** vs **Not done** — scope creep shows up as deferred items that never close or never should have opened.
3. Cross-check **Artifacts** still exist on `main`.
4. Prefer **decision-log** for “what rule still applies”; this file for “what we tried and when.”
5. If state is messy: set Phase to `recover`, write one log entry describing the mess, fix files, then one entry “recovered.”
