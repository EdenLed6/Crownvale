# Private letters | Crownvale 8.0

Open **Quests > The stolen river** after chapter 2. Settle one investigation. Open **Private letters** and tap an available portrait. Play the next letter or return later. Closing Quests keeps a board. Leave resets that attempt. Hint highlights one move or suggests Undo if the position cannot win.

## What persists

- [Six letters per companion](../web/mysteries7.js#L571) open with that witness's verdicts in acts 1, 2, 3, 5, 6 and 8. Earlier letters must be settled first. The first river verdict and then the previous personal choice select the next lead and puzzle. The decision previews the resulting activity.
- [Companion trust](../web/mysteries7.js#L58) influences river outcomes. Siding with a rival shifts trust and, for sworn companions, household loyalty. Two settled letters and three trust unlock [one active guide](../web/mysteries7.js#L88). Kit adds timber, Ona adds coins and Tern reduces trap damage on Saga runs. Losing trust suspends a guide's advantage.
- [Final favors](../web/mysteries7.js#L612) depend on the last choice. A qualifying Lands win grants two insight and permanently protects three trust for that companion. Each favor pays once. Several can resolve on the same trip.
- [Saved moves](../web/mysteries7.js#L634) are replayed and validated. Alternate branches are playable under **Other paths** without changing choices, trust, XP or favors. Each companion offers six original cases. A single save can play 18 decisions for a combined 1,080 XP and 18 alternate drills. The drills reuse the stories.
- [Board rules](../web/mysteries7.js#L692) and [phone controls](../web/mysteries7.js#L803). Screenshots show [letters](bonds8-tab.png), [ration](bonds8-case0.png), [lamps](bonds8-case1.png), [lock](bonds8-case2.png), [escort](bonds8-case3.png), [seal](bonds8-case4.png), [wager](bonds8-case5.png) and [favor](bonds8-ending.png).

## Verification

Run from the project directory in PowerShell.

```powershell
. ./tools/node.ps1
$exe = Find-CrownvaleNode
$env:NODE_PATH = Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
& $exe --check web/mysteries7.js
& $exe tests/bonds8.cjs --shots
& $exe tests/mysteries7.cjs
& $exe tests/companions6.cjs
```

All four checks passed against the working web build. [Coverage](../tests/bonds8.cjs#L21) includes 36 first decisions across two test saves, 36 alternate rehearsals, 3 to 34 taps on shortest paths, all six field outcomes on generated maps with injected results, malformed saves, guide loss and recovery, mission and progression gates, death and duplicate reward protection. [Touch checks](../tests/bonds8.cjs#L94) covered all six puzzles, restored progress, hint behavior, practice, 44px targets and five Chrome viewports. Earlier suites passed 48 river solutions, 192 verdicts, 64 councils, 24 household histories and 416 malformed saves.

Review found a missing [anchor drawing](../web/mysteries7.js#L414) in the existing current puzzle. The new visible dock assertion reproduced it before correction. A 320x480 capture also exposed the portrait hint behind the sticky title, then clipped bottom tools after moving the board. Both geometry assertions failed before the corresponding fixes and pass together.

## Limits

Chrome touch emulation and injected expedition outcomes cannot establish physical device ergonomics, field difficulty or human interest. The cases are finite. Perfect play against the wager may push players toward hints. Measure hint use and whether players return for alternate outcomes before expanding these stories further.
