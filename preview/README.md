# Optional UI preview (Radix Themes)

**Not required** to judge the content system. Cases under `work/` remain the source of truth.

Thin React shell so reviewers can see **final strings in neutral chrome**.

## Stack

- React + Vite
- [`@radix-ui/themes`](https://www.radix-ui.com/themes) — **MIT** (WorkOS). Re-check LICENSE on the pinned version.

## Hard bans

- No real company logos or wordmarks
- No proprietary brand fonts
- No deliberate “looks like Company X” UI
- Fictional names only as plain text: Halden, Lumen Route, Folio Lane
- No invented metrics

## Behaviour

- Default locale: **zh-HK** (HK-first)
- Locale toggle is global; preference stored in `localStorage`
- Surfaces differ by case: Lumen day-of alert, Halden empty state, Folio status panel

## Run locally

```bash
cd preview
npm install
npm run dev
```

| Route | Surface |
|-------|---------|
| `/` | Index |
| `/lumen` | Day-of / connection risk |
| `/halden` | Empty classes |
| `/folio` | Application not selected |

## Attribution

Radix Themes is MIT-licensed. This portfolio is not affiliated with WorkOS or Radix.
