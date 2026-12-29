# Content System Portfolio

This repository (`calv-space`) is a working content system, not a personal marketing site.

It shows how to design a reusable method, write to three deliberately different brands, adapt across locales (zh-HK first), and evaluate the result with anchored rubrics.

Real company names from any private brief stay out of every file.

**AI / collaborator handoff:** [`HANDOFF.md`](HANDOFF.md) (current state) · [`work/project-log.md`](work/project-log.md) (timeline) · [`work/decision-log.md`](work/decision-log.md) (binding rules).

## Ten-minute reading path

1. **System overview** — start in `system/` (lifecycle, adaptation, locale packs, brief schema, prioritization, claims policy).
2. **One voice** — open any brand under `brands/` (voice + guidelines + channels + glossary + annotated strings). Try `brands/lumen-route/` first.
3. **One rubric** — `rubrics/` (voice, UX, **locale-quality** master, risk). zh-HK worked example: `zh-hk-quality.md`.
4. **How to read a case** — [`work/README.md`](work/README.md).
5. **Cases** under `work/`:
   - [`lumen-route-irregular-ops`](work/lumen-route-irregular-ops/) — disruption / connection at risk
   - [`halden-empty-and-push`](work/halden-empty-and-push/) — empty state + reminder push
   - [`folio-lane-rejection`](work/folio-lane-rejection/) — application not selected
6. **Locale samples** — [`work/locale-samples/`](work/locale-samples/) (EN / zh-HK / zh-CN / en-HK on one alert).
7. **Visuals** — [`docs/visuals/`](docs/visuals/).
8. **Decision log** — [`work/decision-log.md`](work/decision-log.md).
9. **Optional string preview** — [`preview/`](preview/) (Radix Themes; local run).

## How the work is structured

| Folder | Purpose |
|--------|---------|
| `system/` | Method: lifecycle, adaptation, locale packs, schemas, prioritization, claims policy |
| `brands/` | Source of truth per brand: voice, guidelines, channels, glossary, annotated examples (EN + zh-HK) |
| `rubrics/` | Voice, UX, **locale-quality (master)**, risk; zh-HK worked example |
| `.cursor/skills/` | Stage skills plus **content-mode** (router) and **content-adapt** |
| `work/` | Cases + samples + decision-log + **project-log** + regression checklist |
| `docs/visuals/` | Markdown/Mermaid illustrations for reviewers |
| `docs/pr-batching.md` | Theme-complete PR rules |
| `preview/` | Optional Radix Themes frames for string placement (local run) |
| `HANDOFF.md` | Current state for humans and other AI tools |

## Skills

Stage skills: `content-prioritize`, `content-brief`, `content-draft`, `content-adapt` / `content-adapt-zh-hk`, `content-evaluate`, `content-audit`.

**Router:** `content-mode` — playbooks `full-case`, `single-stage`, `audit-only`, `revise-from-scores`.

## Brands (provisional names)

| Brand | Sector | Channel depth |
|-------|--------|----------------|
| **Halden** | Everyday movement apparel + community | [`channels.md`](brands/halden/channels.md) |
| **Lumen Route** | Premium long-haul / HK travelers | [`channels.md`](brands/lumen-route/channels.md) |
| **Folio Lane** | Professional profiles + opportunities | [`channels.md`](brands/folio-lane/channels.md) |

The method is reusable. The brands disagree with each other on purpose so the same workflow produces different copy.

## Sequence

1. Spine on `main`.
2. System + brand packs + stage skills + Lumen Route case.
3. Multi-locale architecture.
4. content-mode router.
5. Channel-depth guidelines.
6. Additional cases (Halden + Folio Lane).
7. Reviewer layer.
8. Visual layer.
9. Optional UI preview (Radix).
10. Locale packs zh-CN / en-HK v1.
11. Master locale-quality + multi-pack samples + skill alignment.
12. **Handoff + project log** — static memory for tools (`HANDOFF.md`, `work/project-log.md`).

---

*No invented biography, client lists, metrics, or real brand names. No real logos, brand fonts, or “looks like Company X.”*
