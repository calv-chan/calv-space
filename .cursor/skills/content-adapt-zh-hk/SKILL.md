---
name: content-adapt-zh-hk
description: Adapt source draft into Hong Kong Traditional Chinese (zh-HK). Use after source draft is ready and zh-HK is a target locale.
disable-model-invocation: true
---

# content-adapt-zh-hk

Specialized entry for the primary locale in this repo. Same method as `content-adapt` with pack fixed to zh-HK.

## When to use
Source draft exists and zh-HK is in scope. For zh-CN, en-HK, or multi-locale in one pass, prefer `content-adapt`.

## Procedure
1. Read `system/adaptation.md` (locale-agnostic rules).
2. Read `system/locales/zh-HK.md` and the brand `voice.zh-HK.md` + `guidelines.zh-HK.md`.
3. Adapt (do not dump-translate). Restructure when needed for natural HK reading order.
4. Apply brand pronoun and English-retention rules.
5. Record: structural changes, English kept, any line over budget.
6. Run a Simplified-character leak check.

## Paths to read
- `system/adaptation.md`
- `system/locales/zh-HK.md`
- `system/locales/README.md`
- `brands/<brand>/voice.zh-HK.md`
- `brands/<brand>/guidelines.zh-HK.md`
- `brands/<brand>/glossary.md`
- Source draft
