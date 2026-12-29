# Project log — chronological memory

**Purpose:** Timeline for pick-up, recovery, and optimization reviews.

| Path | Role |
|------|------|
| **This file** | Chronology — append only |
| [`decision-log.md`](decision-log.md) | Binding rules |
| [`../../HANDOFF.md`](../../HANDOFF.md) | Current snapshot |

**Newest first.** Times **HKT (UTC+8)**.

---

## How to append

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

Also: binding rules → `decision-log.md`; phase change → root `HANDOFF.md`; content touched → `../regression-checklist.md`.

---

## 2026-12-29 ~22:35 HKT — Lean memory paths + richer Lumen evidence

| Field | Entry |
|-------|-------|
| **Phase** | building (content depth) + docs lean |
| **Actor** | human + assistant |
| **Done** | Lumen evaluate enriched; Folio locale sample; side-by-side rejected row; **single** root `HANDOFF.md`; logs only under `work/memory/`; deleted duplicate handoff + work/* stubs |
| **Not done / deferred** | New brands; heavy visuals |
| **Why** | Evidence density; owner asked for leaner memory paths |
| **Artifacts** | `feat/richer-judgment-evidence` |
| **Follow-up** | Merge; regression checklist; pause |
| **Rollback hint** | Revert PR |

---

## 2026-12-29 ~22:05 HKT — Memory folder introduced

| Field | Entry |
|-------|-------|
| **Phase** | documentation |
| **Actor** | human + assistant |
| **Done** | `work/memory/` three roles (later leaned) |
| **Not done / deferred** | — |
| **Why** | Tool memory |
| **Artifacts** | PR #14 |
| **Follow-up** | Lean paths |
| **Rollback hint** | — |

---

## 2026-12-27 — Master locale-quality (PR #13)

| Field | Entry |
|-------|-------|
| **Phase** | building |
| **Actor** | human + assistant |
| **Done** | locale-quality master; samples; skills |
| **Not done / deferred** | Full zh-CN case |
| **Why** | One rubric all languages |
| **Artifacts** | PR #13 |
| **Follow-up** | Pause then depth |
| **Rollback hint** | decision-log keeps rule |

---

## Optimization reviews

1. Phase / Follow-up thrash.
2. Done vs deferred scope creep.
3. Artifacts on `main`?
4. Binding → decision-log; history → this file.
