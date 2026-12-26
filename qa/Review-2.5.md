# Crownvale 2.5 | Android bug audit

**Private test build 10.** Install as an update to preserve progress. Tested with a local offline kingdom. No store submission. [Installation log](install25-final.log) and [release checklist](../docs/RELEASE.md).

## What failed and how it was checked

The 2.4 starting point is preserved in the local backup-v2.4 folder. Three independent reviewers covered city, field and management in one parallel round. The integration pass covered controls, maps, puzzles, storage, rendering, Android and packaging. The second and third APK candidates corrected issues seen in manual play.

| Reproduction | Correction and evidence |
|---|---|
| Hold the stick with one thumb. Press Dodge or Drink with another. | Handle secondary finger release on the original active control and reject canceled or off-button gestures. [game.js:465-490](../web/game.js#L465), [2.4 failures](input25-red.log), [CDP touch test](../tests/input25.cjs). The automated test uses real browser pointer events. Android swipes and taps were tested separately. |
| Lift far from a touch origin, pinch, open a map while walking or finish a targeted resource before arriving. | Ignore long releases without move events and additional fingers beyond two. Cancel obsolete targets and pending walk commands. Use the closest valid ray hit. [game.js:33-40](../web/game.js#L33), [game.js:493-563](../web/game.js#L493). |
| Zoom in, move to opposing corners and try to touch doors and loot. | 836 missed centers on 2.4 across 1,792 room views. Place markers near their projection while avoiding controls and other markers. Final run checked 7,616 centers with zero misses. [game.js:72-155](../web/game.js#L72), [before](pins25-red.log), [after](final-screen25.log). Tappable centers do not establish perfect edge clearance. |
| Enter from the north. A working arrow can still obscure the hero. | Reserve space for the hero at entrances, independent of current position. [game.js:78-89](../web/game.js#L78), [329 of 960 before](arrival25-red.log), [0 of 960 after](final-screen25.log), [Android before](v25-fight.png), [after](v25-final-visible.png). |
| Rotate or resume a paused walk. Return home after a dungeon. | The game showed the room before arrival and retained a dungeon behind the town summary. Redraw the scene that owns the screen. [game.js:182-183](../web/game.js#L182), [game.js:581-615](../web/game.js#L581), [before](scene25-red.log), [regression](../tests/scene25.cjs), [Android before](v25-return.png), [after](v25-release-summary.png). |
| Change the keep and return to the atlas. Use a vault in landscape. | Invalidate the cached skyline when displayed levels or paint change. Keep the board scroll position after a move. All 12 boards previously jumped 283 to 375 pixels. [atlas.js:199](../web/atlas.js#L199), [vaults.js:109-132](../web/vaults.js#L109), [before](maps25-red.log), [checks](../tests/maps25.cjs). |
| Import a broken dungeon, cancel New Game or explicitly erase the town. | Reject missing keys, bad enemy health, unknown objects and impossible room positions. Cancel returns to Settings. Confirmed erasure removes local recovery slots as well. [dungeon.js:156-179](../web/dungeon.js#L156), [game.js:255-267](../web/game.js#L255). Erasure tested only in isolated browser storage. Export a copy before a deliberate reset. |
| Kill a regional lord with Strike or a delayed arrow. | Protect the steel and relic message from the generic kill toast. [game.js:396](../web/game.js#L396), [hero.js:410](../web/hero.js#L410), [before](reward25-red.log), [test](../tests/reward25.cjs). |
| Move, paint, draw a gate, switch quality or use a short landscape window. | [City review](city25.md) covers seven issues, affected lines, exact checks and tradeoffs. [game.js:253](../web/game.js#L253) applies graphical changes immediately. |
| Cross a wall corner, explore fog, rescue an ally, rest at a fire, leave and return for loot or defeat a guard. | [Field review](field25.md) covers movement, recovery from old positions, visibility, objectives, reward timing, duplicated gold keys and the repeated cache exploit. A retreat no longer replenishes those caches. |
| Back, workstations, research, gear, production, quests, road saves and combat arts. | [Menus review](menus25.md) covers all 36 buildings, 24 recipes and 166 views. Upgrading now credits completed production at the old rate. Access requirements reference the strongest applicable building. |

## Manual Android session

I used screenshots, swipes, taps, rotation and Android Back on a headless API 36 emulator in airplane mode. I chose actions from the visible UI, with no injected rewards or edited saves on Android. This is a single emulator with software graphics, no physical touchscreen and no speaker output.

1. Updated 2.4 to the first candidate in place. Witchlight Elite retained 113 HP, one of three lanterns and 10% exploration. [Before](v25-previous.png), [after](v25-updated.png).
2. Steered, tapped a hazard, rotated, dodged and healed from 43 to 88 HP. Potions dropped from three to two. After Home, force-stop and relaunch the survey retained 12%, lantern progress and health. [Dodge](v25-dodge.png), [heal](v25-heal.png), [cold launch](v25-cold.png).
3. Built a nine-tile wall, replaced a tile with a gate, used Undo, Redo and Done. [Wall](v25-wall.png), [gate](v25-connected.png), [town](v25-town.png).
4. Walked to Briarwood, took stone and tracks, opened a chest, took the coins and held Strike against a wolf. Android Back showed three rooms and the loot. [Walk](v25-journey.png), [chest](v25-chest.png), [fight](v25-fight.png), [map](v25-map.png). Reopened that save on candidate two and tapped the corrected north door. [Entrance](v25-final-visible.png), [opposite side](v25-final-room.png).
5. On the final APK, rotated with travel options open, backgrounded and resumed, rode to Briarwood and returned. [Paused](v25-rotate-pause.png), [resumed](v25-resume-pause.png), [arrival](v25-release-dungeon.png), [town summary](v25-release-summary.png). Canceled New Game, returned to Settings and used the native Stay button. [Cancel](v25-keep.png), [Settings](v25-keep-return.png), [exit prompt](v25-exit-check.png).
6. Collected three gold, opened Trade and bought ten timber for five gold. An immediate Home and force-stop before observing a receipt reopened with the unchanged 69 timber and 40 gold. I cannot establish whether the first tap was accepted. On the repeat I observed the transaction before closing. The new 79 timber and 35 gold survived a cold launch. [Initial](v25-buy-before.png), [after purchase](v25-buy-after.png), [relaunch](v25-confirmed-restart.png). Wait for the balance change before force-closing.

## Reproducible verification

PowerShell 7 from the project root with the installed Chrome, Node and Playwright modules. The optional V8 collector requires the qa/v8-25 directory. Running verify.ps1 alone uses the ordinary test path.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
$env:NODE_OPTIONS='--require=./tools/coverage25.cjs'
./verify.ps1 *>qa/verification25.log
node tests/field25.cjs --stress
node tests/arrival25.cjs
node tests/sweep25.cjs
node tests/scene25.cjs
node tests/briefs25.cjs
node --expose-internals tools/audit25.cjs
./android/build.ps1 -Staging
adb -s emulator-5584 install -r .\release\android\Crownvale.apk
./tools/package.ps1
```

- [Full suite](verification25.log) exited 0. It started before the two visual fixes. The Android builds at its end used the final files. The changed screens and shared controls were checked again in [the entrance pass](entrance-recheck25.log), [final screen pass](final-screen25.log), [scene test](../tests/scene25.cjs) and [brief pass](briefs25.log). The four additional scripts are now in verify.ps1. The 10-chapter offline replay used accelerated travel, 38 dodge taps and a reload after victory. See verification25.log lines 208-230. It was not a timed human run.
- 48 travel destinations in two orientations, 1,506 visible HUD center checks and 182 forks. Pinch tested in the city and atlas. All passed. [Route sweep](sweep25.log) uses fixture unlocks and advances the travel clock. [Brief sweep](briefs25.log) renders all 768 mission briefs including optional contracts in two orientations and checks 8,616 enabled button centers across the screens. The checks scroll buttons into view. They do not activate every choice.
- [Full suite](verification25.log) lines 26-56 and 99-103 cover 32 dungeon routes, 396 paid upgrades, 120 studies, 10,000 puzzle boards, 10,000 generated layouts, 140 rendered enemy rigs and 1,000 frontier layouts. The 672-clear campaign navigation simulation substitutes combat and puzzle outcomes. The separate live combat simulation idealizes routes and puzzle solutions. Neither proves year-long engagement.
- [Source ledger](Audit-2.5.md) and [machine-readable line index](Audit-2.5.json) cover 12,427 first-party game lines. The parser found no duplicate global function declarations or duplicate static object keys. Browser V8 traces matched 1,275 of 1,473 function ranges and 9,455 of 11,458 statement starts. These are partial, source-hash-matched measurements. They exclude inline bundles, worker code, Node simulations and Android play. Static line indexing and split review are not personal manual verification of every source line.
- Android signature v2 and v3, launcher, alignment, 57 assets, no permissions, test signing continuity, reproducible smoke builds and universal bundle conversion passed. Java reports deprecated API use. The app bundle is unsigned staging output. [Installed SHA-256](install25-final.log) is C5DADC10A26282CD501AB2A4D0A0C15F5AD6DC85D17BE01DF04027B92B49A3F7.

## Remaining exposure

No physical device, personal save or 320-hour play study was available. Audio checks covered offline decoding, non-silent signal, mute, mix and suspension in Chrome. The emulator had no speaker output. In software graphics the forest frame-time 95th percentile was 62.2 ms in this run, so the rendering budget pass cannot establish consistently smooth movement on phones. See verification25.log lines 143-149. Prioritize physical two-thumb input, edge gestures, long sessions and interruption during writes before public release.
