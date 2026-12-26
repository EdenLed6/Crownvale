# Crownvale 2.6 wilderness and map verification

## Defect and correction

At a lit coastal fire, a player missing two HP received the message "+25 health". The test captured the actual message and confirmed that only two HP were restored and a second attempt gave no HP. After the correction in [wild.js:392-395](../web/wild.js#L392), the message reports the effective heal. [wild26.cjs:117-131](../tests/wild26.cjs#L117) also tests full health, spending the rest once, and recovery capped at 25 HP.

## Function coverage

The [2.5 ledger](Audit-2.5.json) had 44 uncovered ranges in these files. The [isolated browser trace](v8-26/wild26.cjs-0.json) for [wild26.cjs](../tests/wild26.cjs) reached all 242 current functions in the six files, including every historical gap. The check matched V8 offsets to the current source hashes.

| Source | 2.5 gaps | Functions | Test evidence |
|---|---:|---:|---|
| [world.js](../web/world.js#L302) | 3 | 53 | Lines 14-19 load the legacy field fixtures in four zones. The render must have the expected actors, zone and geometry, and projection must round trip. |
| [atlas.js](../web/atlas.js#L39) | 2 | 38 | Lines 20-46 use the mouse wheel, cancel a two-finger pinch, open the 12-site and 20-site maps, change orientation and select all five risks. |
| [travel.js](../web/travel.js#L116) | 1 | 18 | Lines 47-56 verify seven decoration colors, road counting and invalid route rejection. |
| [panorama.js](../web/panorama.js#L3) | 14 | 14 | Lines 57-68 directly render the older journal and its three founding woodcuts. All twelve contract illustrations must be distinct and finite. |
| [horizon.js](../web/horizon.js#L107) | 17 | 47 | Lines 57-116 test the old hunt button, a rush after one clue, discovery map taps, Scout and the color/symbol journal. |
| [wild.js](../web/wild.js#L146) | 7 | 72 | Lines 68-131 check three trail signs, all nine frontier starts, four sky rotations with incorrect and correct answers, duplicate completion rejection, saves and fire behavior. |

## Commands

From the workspace root with PowerShell and local Chrome installed, using Node 24 and the existing Playwright installation.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
$env:NODE_OPTIONS='--require=./tools/coverage26.cjs'
node tests/wild26.cjs
node --expose-internals tools/gaps26.cjs '^(horizon|wild|world|panorama|atlas|travel)$' --all
```

The first command failed before the fire correction, with "+25 health" received and "+2 health" expected. It passed after the fix. The gap checker printed "2.5 gaps 44 remaining 0" with no uncovered current function ranges. I also checked the trace with only wild26.cjs selected.

The legacy field and old journal are compatibility fixtures. The journal helper was invoked directly because the normal game opens the atlas. The puzzle and fire scenarios use controlled player positions, the journal model and game actions. These measurements prove execution and the assertions above. They do not establish exhaustive branch coverage, human play duration or physical touchscreen behavior.
