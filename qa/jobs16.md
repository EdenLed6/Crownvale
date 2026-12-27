# Work and offline storage | 16.0

Run from the repository root with Node, Playwright and installed Chrome. Optional SHOTS16 points to an existing directory for touch screenshots.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'
node tests/jobs16.cjs
```

Observed result

```text
PASS queues, costs, import, workers, time, storage, quest boosts
PASS touch build, undo, assign, recruit, cancel, upgrade, study, offline restart, legacy save conversion
```

Related regression commands passed in the same checkout.

- `node tests/city15.cjs`
- `node tests/city151.cjs`
- `node tests/economy10.cjs`

## Evidence and design decisions

- Fresh games use timed work. Existing saves keep their original pace until Work > Enable timed work. Switching back settles collectible stocks and requires an empty queue. See web/archive.js:62-76 and web/jobs16.js:202-219.
- Orders pay on placement. Six slots share two building crews and one research crew. Additional workers accelerate a project by diminishing increments up to 3x. Cancellation returns materials once. See web/jobs16.js:63-109 and web/realm.js:78-84.
- Solo times start at five minutes for a cottage and ten minutes for a sawmill. A level-five sawmill takes three hours. Storage is measured per building. The granary adds capacity. See web/jobs16.js:9-23 and web/rules.js:178-188.
- Catch-up advances chronologically, including waiting orders and production after the exact completion time. Editing, expeditions and live defense defer application until a safe return. Quest wins accelerate active projects. See web/jobs16.js:110-151.
- Tests use Chrome mobile touch emulation with real buttons and a seeded placement coordinate. They cover undo/redo, a reserved plot, worker changes, refunds including bars and steel, concurrent research and upgrades, malformed saves and legacy conversion. Offline tests advance timestamps, then reload the saved kingdom. They verify both long gaps and backward time. See tests/jobs16.cjs:12-99.
- Reviewed screenshots at 320x568, 360x780 and 568x320. Checked horizontal overflow for the work panel and buttons. The small-screen layout retains touch targets and collapses the redundant worker icon. See web/jobs16.css:7-24.

## Limits

Device time is the offline clock. Moving it forward can accelerate work. The clock never grants negative progress. Browser checks do not establish native Android storage behavior, physical device performance or long-term balance.
