# Crownvale 2.6 | City and progression regression pass

The previous source audit missed 60 function or callback ranges across seven scripts. The source-matched Chromium trace check returned `2.5 gaps 60 remaining 0`. The denominator is the 2.5 gap list. It does not count branches.

| File | Previously missed | Exercise |
| --- | ---: | --- |
| hall.js | 3 | Pinned study and site shortages, fallback station selection |
| rules.js | 15 | Annex costs, construction overlap, medals, writs, districts, steel and charter claims |
| realm.js | 11 | Workers, verdict exclusivity, research payment, smelting, connected road income and food bonuses |
| domain-ui.js | 3 | Reopening history across policy changes and checking the chapter transition |
| guide.js | 10 | Smithy objective, cost guidance, briefing, door approach, entering camp and accepting a blessing |
| town.js | 15 | Roof selection, paint, rotate, remove, undo, annex, tile stroke, snap, replacements and older menu helpers |
| marches.js | 3 | Adjacent claims, a completed first road, honors and duplicate rewards |

## Five baseline failures

- `tests/town26.cjs:12-31` tested seven malformed imports. Version 2.5 accepted four problematic layouts. Two street decorations shared a tile, one building was outside the playable world, two buildings were on the same point, and one building occupied an unpurchased district. The updated loader rejects all four at `web/archive.js:9-16`. Checks at `tests/town26.cjs:59,89` preserve valid district buildings, pins and road tiles.
- `tests/town26.cjs:32-38` restored a chapter index 7 kingdom with a missing Smithy. Version 2.5 targeted building -1 and threw `Cannot read properties of undefined (reading 't')` in `web/guide.js:144-146`. The repaired branch at `web/guide.js:15` returns a plan for a replacement Smithy. The save is recoverable.

## Verification

PowerShell from the workspace root. The baseline command requires the local snapshot and should run before enabling trace collection.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node tests/town26.cjs --before
$env:NODE_OPTIONS='--require=./tools/coverage26.cjs'
node tests/town26.cjs
node --expose-internals tools/gaps26.cjs '^(hall|rules|realm|domain-ui|guide|town|marches)$'
```

The 2.5 baseline failed five assertions. The current source passed with no page errors. The browser operated on a 390 by 844 touch viewport using Chrome with software rendering. The test dispatches real browser taps for construction, removal, annexation, policy, workforce and camp interactions. Older menu helpers, malformed records, reward calculations and logistics use direct calls or fixtures. The camp victory flag is set directly for an isolated payout guard. This run does not establish physical Android behavior or player retention.
