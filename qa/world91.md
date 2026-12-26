# Crownvale 9.1 | Atlas and journal review

[Map before](world91-before.png) | [Map after](world91-preview.png) | [Journal before](world91-case-before.png) | [Journal after](world91-case.png)

## Reproduction and repairs

1. Simulated eligible surface trips in each of 20 frontier regions. Without a prior interview or selected case the game recorded 0 of 20. Returning alive now banks earned clues in 20 of 20. Pinning a case is optional. Defeats, underpasses and road segments do not grant field credit. Repeating a receipt pays nothing. [Evidence handling](../web/campaign9.js#L122).
2. Pinning a frontier case while tracking the Pale King previously marked the matching destination as a different trip. [Atlas](../web/atlas.js#L113) and [road](../web/quests4.js#L61) now acknowledge the relevant case. Conditions, forecasts and extra offers are grouped under Loot & conditions. Risk and travel stay directly available.
3. The journal previously opened an unrelated suggestion when a verdict was ready. The [case book](../web/campaign9.js#L233) prioritizes an explicit pin, then the last ready case or another ready case. It scrolls into view. No shortcut reveals the solution.
4. At 640 by 320 the destination sheet buried Travel below the fold. The revised [layout](../web/campaign9.css#L49) gives the sheet its own scrolling content with fixed primary controls. A second pass caught an overflow at 320 by 480 and a covered Tales button. Both passed after correcting the sizing.
5. Pausing a ride before the first motion tick offered Walk and Ride again while the horse remained active. The [resume action](../web/travel.js#L67) now states Resume ride.
6. A late risk event after dismissing the destination raised a JavaScript exception. The [selection guard](../web/atlas.js#L151) ignores stale or invalid changes. The test dispatches the obsolete operation directly.
7. Optional saga strategy no longer displaces the region name with Tactics in the [field caption](../web/guide.js#L183).

## Verification

- `node tests/world91.cjs` passed. The [regression](../tests/world91.cjs#L12) exercises evidence rules, 216 preview checks across six viewport sizes, touch selection of a route, homecoming and reload, paused riding and journal selection.
- 14 adjacent suites passed. [Test logs](world91.log). Reproduce with this PowerShell command from the project root with Node and Playwright available.

```powershell
foreach($name in 'campaign9','world23','seasons5','map31','atlas22','atlas4','travel22','fieldguide4','session24','under43','mysteries7','wild26','echo43','routes43'){
 node "tests/$name.cjs"
 if($LASTEXITCODE){throw $name}
}
```

- `node tests/linked-year7.cjs --combined9` passed [three synthetic histories](world91-year.log), 1,095 save validations, all 20 rulings per history and 123 simulated deaths.

Chrome touch emulation uses staged progress, simulated evidence and accelerated travel for some tests. The year simulation supplies wins, resources and solver actions. These checks do not establish physical-device comfort, human pacing or player enjoyment.
