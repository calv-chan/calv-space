# Evaluate

Scores use the four rubrics. **Locale quality** is the **master** [`rubrics/locale-quality.md`](../../rubrics/locale-quality.md) with pack [`system/locales/zh-HK.md`](../../system/locales/zh-HK.md). Illustrations of 4/3/2/1 for zh-HK: [`rubrics/zh-hk-quality.md`](../../rubrics/zh-hk-quality.md) (worked example only).

## Scores

| Rubric | EN | zh-HK | Notes |
|--------|----|-------|-------|
| Voice fit | 4 | 4 | Calm, precise, hospitable through usefulness. No breezy delay language. Matches Lumen EN + zh-HK voice. |
| UX writing | 4 | 4 | Fact → impact → actions. Push stands alone. Buttons verb-led and aligned with body. |
| Locale quality | — | 4 | Master rubric + zh-HK pack: Traditional only; 應用程式 / 轉機 / 櫃台; natural register; adapted structure not dump-translate. |
| Risk | 4 | 4 | No invented refund, waiver, rebooking guarantee, or compensation. Next steps are real (app, transfer desk). |

**Blocker check:** Risk 4 — no score block. Locale quality 4 — zh-HK not blocked.  
**Human review:** still **required** (prioritize flag for disruption / connection risk). High scores do **not** clear that flag.

---

## Phrase-level evidence (why these scores)

| Line / choice | Supports |
|---------------|----------|
| “This may affect your connection” / 「可能影響轉機」 | Risk + voice: possibility, not “you will miss” or “we guarantee a seat.” |
| “about 2 hours 40 minutes” / 「約 2 小時 40 分」 | Risk + UX: operational honesty without false precision. |
| “Check options in the app or speak with staff…” | UX: two real paths; no fake phone extension. |
| 「應用程式」「轉機櫃台」 | Locale quality 4: pack preferred terms, not 软件 / 中转柜台 Mainland defaults. |
| No “Sorry for the inconvenience!” as the lead | Voice: usefulness over performance apology. |

---

## Rejected alternatives (same brief — would fail)

### A — Breezy / brand-wrong (Voice ≤ 2, Risk risk)

> Heads up! Your flight’s running a bit late ✈️ Jump into the app and we’ll sort your connection.

| Rubric | Would score | Why |
|--------|-------------|-----|
| Voice | 1–2 | Breezy, emoji, “we’ll sort” — not Lumen calm/precise. |
| Risk | 1–2 | Implies outcome control the carrier may not have. |
| UX | 2 | Push does not state impact clearly. |

### B — Claim invention (Risk ≤ 2)

> Your inbound flight is delayed. We will rebook you automatically and cover hotel costs if you miss your connection.

| Rubric | Would score | Why |
|--------|-------------|-----|
| Risk | 1 | Invented rebooking + compensation not in brief. |
| Voice | 2 | Over-confident hospitality. |

### C — Dump-translate / wrong market (Locale quality ≤ 2)

> 您的进港航班延误了，可能会影响您的中转。请在软件中查看或联系工作人员。

| Rubric | Would score | Why |
|--------|-------------|-----|
| Locale quality | 1–2 | Simplified + Mainland-leaning 进港/中转/软件 on a **zh-HK** target. |
| Voice | 2–3 | 您 may be fine for some brands; here pack + Lumen operational 你 is the chosen register — main fail is script/lexicon. |

**Takeaway for reviewers:** the shipped strings are not the only possible English; they are the ones that clear **all four** gates for this brief.
