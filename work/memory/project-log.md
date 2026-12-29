# Project log — chronological memory

**Purpose:** Timeline for pick-up, recovery, and optimization reviews (workflow, scaffolding, scope).

| File | Role |
|------|------|
| **This file** | Chronology — append only |
| [`decision-log.md`](decision-log.md) | Binding rules |
| [`handoff.md`](handoff.md) | Current snapshot |

**Newest first.** Times **HKT (UTC+8)**. Approximate OK.

---

## How to append

After a meaningful merge, phase change, or aborted experiment, add at the **top** (below this section):

```markdown
## YYYY-MM-DD HH:MM HKT — short title

| Field | Entry |
|-------|-------|
| **Phase** | building / pause / optimize / recover |
| **Actor** | human / tool / both |
| **Done** | What landed |
| **Not done / deferred** | Explicit non-goals |
| **Why** | Intent |
| **Artifacts** | Paths, PR numbers |
| **Follow-up** | Next action or none |
| **Rollback hint** | How to undo / what still binds |
```

Also: binding rules → `decision-log.md`; phase change → `handoff.md`; content paths touched → `../regression-checklist.md`.

---

## 2026-12-29 ~22:20 HKT — Richer Lumen judgment evidence

| Field | Entry |
|-------|-------|
| **Phase** | building (content depth; still no new brands) |
| **Actor** | human + assistant |
| **Done** | Lumen `05-evaluate` phrase-level notes + rejected alternatives; master locale-quality named; Folio multi-pack sample; side-by-side rejected row |
| **Not done / deferred** | Heavy visual redesign; new brands; Halden multi-pack sample |
| **Why** | Evidence density > more scaffolding |
| **Artifacts** | `work/lumen-route-irregular-ops/05-evaluate.md`, `work/locale-samples/folio-not-selected.md`, `docs/visuals/side-by-side.md` |
| **Follow-up** | Owner regression checklist after merge; optional return to pause |
| **Rollback hint** | Revert this PR; scores philosophy unchanged |

---

## 2026-12-29 ~22:05 HKT — Memory folder scaffold

| Field | Entry |
|-------|-------|
| **Phase** | pause + documentation |
| **Actor** | human + assistant |
| **Done** | `work/memory/`; thin root `HANDOFF.md` |
| **Not done / deferred** | New product work |
| **Why** | One folder; three roles |
| **Artifacts** | PR #14 |
| **Follow-up** | Content depth when owner asks |
| **Rollback hint** | Revert #14; spine unchanged |

---

## 2026-12-29 ~17:40 HKT — Confirm #13; pause (A)

| Field | Entry |
|-------|-------|
| **Phase** | pause |
| **Actor** | human + assistant |
| **Done** | #13 verified; pause chosen |
| **Not done / deferred** | Then: case hygiene, samples |
| **Why** | Spine complete enough |
| **Artifacts** | PR #13 |
| **Follow-up** | Memory then content depth |
| **Rollback hint** | N/A |

---

## 2026-12-27 — Master locale-quality + skills (PR #13)

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | locale-quality master; samples; content-adapt; pr-batching |
| **Not done / deferred** | Full zh-CN scored case |
| **Why** | One rubric; packs hold conventions |
| **Artifacts** | PR #13 |
| **Follow-up** | Pause |
| **Rollback hint** | decision-log keeps rule |

---

## 2026-12-27 — Locale packs zh-CN / en-HK v1

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | zh-CN, en-HK v1; regression checklist |
| **Not done / deferred** | Native zh-CN production sign-off |
| **Why** | Real multi-locale rules |
| **Artifacts** | `system/locales/zh-CN.md`, `en-HK.md` |
| **Follow-up** | Master locale-quality |
| **Rollback hint** | Cases zh-HK-first |

---

## 2026-12-26 — Radix preview + local Node smoke

| Field | Entry |
|-------|-------|
| **Phase** | building (optional UI) |
| **Actor** | human + assistant |
| **Done** | `preview/`; hard bans |
| **Not done / deferred** | Deploy |
| **Why** | String-in-context |
| **Artifacts** | `preview/` |
| **Follow-up** | Locale depth |
| **Rollback hint** | Content independent of preview |

---

## 2026-12-25 — Cases, reviewer, visuals, 職位空缺

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | Halden + Folio cases; Mermaid; 職位空缺 |
| **Not done / deferred** | Marketing site |
| **Why** | Finish spine sequence |
| **Artifacts** | cases, `docs/visuals/` |
| **Follow-up** | Preview / locales |
| **Rollback hint** | 職位空缺 in decision-log |

---

## 2026-12 (earlier) — Spine, Lumen case, multi-locale, content-mode

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | calv-space; system; brands; Lumen; multi-locale; content-mode |
| **Not done / deferred** | Later cases (since done) |
| **Why** | Method vs brand |
| **Artifacts** | `system/`, `brands/`, skills |
| **Follow-up** | Channel depth |
| **Rollback hint** | Spine is the product |

---

## Optimization reviews

1. Scan Phase / Follow-up for thrash.
2. Done vs deferred → scope creep.
3. Artifacts still on `main`?
4. Binding rule → decision-log; history → this file.
5. Messy state → Phase `recover`, log, fix, log recovered.
