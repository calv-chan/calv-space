# Locale pack: English for Hong Kong market (`en-HK`)

> Part of the locale-pack system. See [`README.md`](README.md) · [`_template.md`](_template.md) · [`../adaptation.md`](../adaptation.md).

**Status: v1.** In this repo English is often the **source** draft. This pack applies when English is a **target** or when EN UI is tuned for readers in Hong Kong.

## Character set / script

- **Required:** Latin script; standard English orthography.
- **Leak:** Chinese characters on EN-only surfaces; mixing US and UK spelling in one surface without a documented rule.

## Lexical defaults

Prefer clear international English with **HK-familiar** established terms:

| Prefer (when relevant) | Notes |
|------------------------|--------|
| MPF | Spell out once: Mandatory Provident Fund |
| Octopus | Payment context only when the product uses it |
| notice period | Employment; practical, not legal advice |
| HKT | When time zone matters |
| HK$ / HKD | Currency; match product pattern |

**Avoid** assuming pure US or pure UK idiom when the reader is in Hong Kong:

- Prefer neutral phrasing over culture-bound slang.
- Place and district names: common HK English usage.
- Spelling: pick **one** system per product (organise vs organize) and stick to it in brand guidelines.

## Source-language retention

- When EN is the only language: N/A.
- When EN sits beside Chinese: keep codes, flight numbers, and approved product names **identical** across locales.

## Pronouns and register

- Default: second person **you**.
- Formality is **brand-controlled** (Halden warm-concrete; Lumen calm-precise; Folio clear-respectful).
- Avoid false cheer in rejection, delay, or failure states (same discipline as other locales).

## Numbers, dates, times, currency

- **Currency:** HKD — e.g. HK$1,280 (match product pattern).
- **Dates:** DD/MM/YYYY is widely understood in HK; use ISO (YYYY-MM-DD) in technical surfaces.
- **Times:** Explicit **HKT** when the reader might travel or compare zones.
- **Phone / ID patterns:** follow product validation; do not invent document rules in copy.

## Domain notes (real usage only)

- **Travel (Lumen Route):** documents, connections, irregular ops — facts → impact → action; no invented compensation.
- **Employment (Folio Lane):** notice period, MPF, gaps — practical, non-judgmental; no promised outcomes.
- **Movement (Halden):** body-aware, concrete; no prestige filler.
- **Non-goals:** stereotypes about Hong Kong, festival tropes, superstition-as-copy.

## Adaptation principles for en-HK

- When English is **source**: use this pack as a **market checklist** (currency, institutions, place names, timezone).
- When adapting **into** en-HK from Chinese: follow `system/adaptation.md`; do not produce US-only or UK-only voice by default.
- Length: EN is often shorter than Chinese; still respect UI budgets.
- Tone traps: American casual in Lumen delays; corporate euphemism in Folio rejection; vague “reach out” without an action.

## Contrast with generic “international English”

| Topic | Generic EN | en-HK (this pack) |
|-------|------------|-------------------|
| Money | USD/EUR assumptions | HKD default for HK product |
| Time | Unspecified zone | HKT when relevant |
| Work | 401(k) etc. | MPF when HK employment context |
| Spelling | Unspecified mix | One system, documented per brand |

## Review

- Native or near-native pass recommended for market terms: **yes**
- Known gaps: product-level spelling policy table per brand when EN ships as a tuned HK surface
