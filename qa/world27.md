# Crownvale 2.7 | World and expedition checks

[Browser regression suite](../tests/world27.cjs#L1). Chrome mobile viewport 390 by 844, simulated touch, software WebGL. Executed from the project root in PowerShell.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
$env:NODE_OPTIONS='--require=./tools/coverage27.cjs'
node tests/world27.cjs
node --expose-internals tools/misses27.cjs sagas,wild,expanse,atlas,marches,travel,biomes
```

Result - `World checks 537 []` plus CDP drag and dismissal checks. The source hash audit reported `134 positions, 0 unobserved` across the seven scripts.

| Reproduction | Final behavior and evidence |
|---|---|
| An imported lookout encounter had no treasury. Selecting Game trail raised a TypeError while setting charted. | [sagas.js:899](../web/sagas.js#L899) checks outstanding event dependencies. Tests include unavailable patrol, camp and treasury. |
| An older saga road record lacked an encounter. Arriving raised a TypeError reading id. | [travel.js:83](../web/travel.js#L83) accepts the missing optional encounter and finishes the trip. |
| A disconnected saved field isolated the player at spawn. | [expanse.js:128](../web/expanse.js#L128) requires connected walkable tiles. |

Positive controls include 100 field saves across 20 regions and five danger levels, plus 160 contract save, decision and reload cycles spanning eight event types. Other checks cover payouts, locks, companion limits, final verdict, stage changes, pact risks, tide, raft positioning, ferry escorts, hunts, field movement, road charters, travel costs, city map extents and atlas gestures.

The tests use browser fixtures, direct calls, controlled actor positions and synthetic end states. They do not play every battle or prove handheld performance. A position can be executed without testing every outcome.
