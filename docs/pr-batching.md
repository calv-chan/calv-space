# PR batching (calv-space)

Prefer **fewer, theme-complete PRs** over many tiny ones—without inviting merge conflicts.

## Default: batch by theme

One PR may include **all** of:

- One architecture decision (e.g. master locale-quality)
- Related skill path updates
- Related samples / decision-log / README pointers
- Regression checklist lines for that change

That is preferred when files do not fight each other.

## Safe to batch when

| Condition | Why |
|-----------|-----|
| Branch cut from **current `main`** after the last merge | Avoids stale README/glossary conflicts |
| One **theme** (locale scoring, preview polish, channel depth) | Reviewers can hold one model in mind |
| Mostly **new files** or non-overlapping paths | Low conflict surface |
| Content/skills markdown only | No lockfile wars |
| You can still **self-check** every test-plan line | Batch size must stay verifiable |

## Split (don’t batch) when

| Condition | Why |
|-----------|-----|
| Long-lived branch + `main` moved a lot | Rebase or new branch instead |
| Preview `package-lock` + large unrelated system rewrites | Separate app vs method noise |
| Unrelated themes (e.g. Folio glossary + Vite config) | Harder review, messy revert |
| Test plan would exceed ~8–10 distinct claims | Split so each PR is checkable in one sitting |

## Conflict hygiene

1. Merge (or close) open PRs before starting a large batch when possible.
2. Prefer **new branch from latest main** over stacking conflicted PRs.
3. If README is touched often, make README edits **last** in the batch or accept a quick follow-up PR.
4. Never leave half-resolved conflict markers on `main`.

## Test plans

Batched PRs still list **atomic** test-plan items (one claim each). Author and reviewer tick only what they verified on the PR branch.
