# Locale pack: Simplified Chinese — Mainland-oriented (`zh-CN`)

> Part of the locale-pack system. See [`README.md`](README.md) · [`_template.md`](_template.md) · [`../adaptation.md`](../adaptation.md).

**Status: v1 rules for method demo.** Native or near-native review still required before treating as production-final for a live Mainland product. This pack is **not** a character-conversion of `zh-HK.md`.

## Character set / script

- **Required:** Simplified Chinese.
- **Leak:** Traditional characters on zh-CN surfaces; mixed script without a documented product reason.
- **Normalization:** Do not “fix” Traditional→Simplified as adaptation. Re-write for Mainland lexicon and rhythm.

## Lexical defaults

**Preferred (illustrative Mainland UI defaults)**  
信息, 软件, 质量, 账户, 登录, 应用, 优惠, 用户, 客户, 设置, 确认, 取消, 通知, 更新, 客服

**Avoid when the surface is Mainland-targeted**  
| HK-leaning | Prefer for zh-CN |
|------------|------------------|
| 資訊 | 信息 |
| 軟件 | 软件 |
| 質素 (service quality sense) | 质量 |
| 帳戶 | 账户 |
| 登入 | 登录 |
| 應用程式 | 应用 |
| 閣下 / heavy 您 everywhere | 你 / 您 per brand policy |

Product glossaries may lock exceptions (proper nouns, trademarked feature names).

## Source-language retention

- **Keep:** codes, IDs, flight numbers, many feature proper nouns, established English SKUs.
- **Often localize:** generic buttons (登录, 提交, 取消), status labels, error explanation.
- Brands may keep more English in tech-heavy UI; document in brand locale guidelines when that brand ships zh-CN.

## Pronouns and register

- **Market default:** 你 is common in consumer apps; 您 appears in formal service, finance, and some customer-care flows.
- **Do not** copy zh-HK pronoun notes blindly (HK 你 norms differ by brand).
- Brand overrides live in brand locale voice files when the brand ships this locale.

| Brand (when it ships zh-CN) | Direction |
|-----------------------------|-----------|
| Halden | Warm 你; short sentences |
| Lumen Route | Calm; 您 only where formality is real |
| Folio Lane | Clear 你 in product UI; more formal in rejection/policy |

## Numbers, dates, times, currency

- **Currency (Mainland surfaces):** CNY / 元 — e.g. ¥128 or 128元; follow product pattern; do not default to HK$.
- **Dates:** YYYY年M月D日 is common in formal copy; numeric forms per product UI.
- **Times:** Explicit timezone when the reader might not be in the same zone (travel).
- **Numbers:** Prefer locale-appropriate separators per product; avoid HK$ and 港幣 on Mainland-only surfaces.

## Domain notes (real usage only)

- **Travel:** Same claims discipline as other locales; document names and process labels follow Mainland wording when the product is Mainland-facing.
- **Employment / profiles:** Avoid HK-only institutions (e.g. MPF) on pure Mainland surfaces; use local equivalents only when the product actually serves that market.
- **Explicit non-goals:** Festival stereotypes, regional mockery, superstition-as-copy.

## Adaptation principles for zh-CN

- **Not** a script conversion of zh-HK. Information order, lexicon, and register are rebuilt.
- Expect length change vs English; re-budget UI strings after adapt.
- Tone traps: overly HK lexicon, overly formal government tone for consumer apps, false cheer in negative status.
- Leak checks: Traditional characters; HK terms (資訊, 登入, 應用程式) on Mainland-targeted UI; HKD on CNY-only surfaces.

## Contrast with zh-HK (quick)

| Topic | zh-HK | zh-CN (this pack) |
|-------|-------|-------------------|
| Script | Traditional | Simplified |
| Info / software | 資訊 / 軟件 | 信息 / 软件 |
| Login / app | 登入 / 應用程式 | 登录 / 应用 |
| Currency default | HKD | CNY (Mainland surfaces) |
| Open roles (Folio, if shipped) | 職位空缺 | Confirm local product term — do not assume 职位空缺 without glossary |

## Review

- Native or near-native review before production: **yes**
- Known gaps: full sector glossaries per brand; optional separate “HK Simplified” pack if needed later (do not overload this file)
