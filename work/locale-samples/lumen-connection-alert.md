# Sample: Lumen Route — connection alert (multi-pack)

**Surface:** Day-of push / in-app alert (same job as the irregular-ops case slice).  
**Forbidden:** Invented compensation, guaranteed rebooking, breezy delay tone.

## EN (source draft)

Your inbound flight is delayed. This may affect your connection. Check options in the app or speak with staff at the transfer desk.

**en-HK checklist:** HKT if a clock time were shown; neutral international English; no US-only slang. (This line is already fine as en-HK market English.)

## zh-HK (adapt — primary pack in this repo)

你的入境航班延誤，可能影響轉機。請在應用程式查看選項，或到轉機櫃台查詢。

| Note | Detail |
|------|--------|
| Structure | Fact → impact → actions (same as EN) |
| Lexicon | 延誤, 轉機, 應用程式, 櫃台 — HK Traditional |
| Register | Calm; 你 acceptable per Lumen zh-HK direction |
| locale-quality (illustrative) | 4 if brand voice matches case evaluate pattern |

## zh-CN (adapt — rebuild, not conversion)

你的进港航班延误，可能影响转机。请在应用中查看方案，或到中转柜台咨询。

| Note | Detail |
|------|--------|
| Not from zh-HK | Rebuilt lexicon: 进港/延误/应用/中转 — Simplified |
| Avoid | 資訊, 應用程式, 登入 as HK defaults on a Mainland-targeted surface |
| Currency/time | N/A on this line; pack would require CNY/HKT rules on other surfaces |
| locale-quality (illustrative) | Score only if zh-CN is in the brief; use master rubric + `zh-CN` pack |
| Review | Native pass before production use |

## What this demonstrates

| Principle | Shown |
|-----------|--------|
| Master locale-quality rubric | Same 1–4 anchors; packs supply terms/script |
| zh-CN ≠ zh-HK conversion | Different wording, not character swap |
| en-HK | Often a checklist on the EN source, not a rewrite |
| Cases stay zh-HK-first | Full scored case remains under `work/lumen-route-irregular-ops/` |
