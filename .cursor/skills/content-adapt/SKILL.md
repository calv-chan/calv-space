---
name: content-adapt
description: Adapt source draft into a target locale using system/adaptation.md and the matching locale pack. Use when the target is not only zh-HK, or when routing multi-locale adaptation.
disable-model-invocation: true
---

# content-adapt

Locale-agnostic adaptation entry. For the common zh-HK path you may use `content-adapt-zh-hk` instead (same rules, pack pre-selected).

## When to use
Source draft exists and one or more target locales are in the brief (zh-HK, zh-CN, en-HK, or a future pack).

## Procedure
1. Read `system/adaptation.md`.
2. For **each** target locale: read `system/locales/<locale>.md` and any brand locale voice/guidelines for that locale.
3. Adapt **per locale** (do not chain zh-HK → zh-CN as conversion; do not dump-translate).
4. Apply brand pronoun and source-language retention rules for that locale.
5. Record per locale: structural changes, terms kept, lines over budget, glossary candidates.
6. Run leak checks defined by that pack (script, wrong-market lexicon, currency).

## Paths to read
- `system/adaptation.md`
- `system/locales/README.md`
- `system/locales/<locale>.md`
- `brands/<brand>/` voice, guidelines, glossary (locale files when they exist)
- Source draft
- Sample pattern: `work/locale-samples/`
