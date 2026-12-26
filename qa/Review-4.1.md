# Crownvale 4.1 | Expedition playtest

Android build 19, package games.crownvale.realm. Choose Update and keep the existing installation. Settings > Save transfer & recovery can export a backup. Android build evidence is [here](build41-final.log).

## Player controls

| Where | What changed | Evidence |
| --- | --- | --- |
| Above the stick | Auto Run collects known supplies, reads regular tracks, takes keys, fights guards and follows legal exits. Gather is the local, non-combat option. Movement, Stop or opening the map interrupts a run. | [Controls](../web/game.js#L88), [planner](../web/gather.js#L39), [route selection](../web/journey41.js#L24), [Android fight](v41-final-auto.png) |
| Chests | Auto takes the basic reward plus the local reserve. Pick a lock yourself for a better chance at gold and tonics. A started lock stays yours. Auto never spends a tonic, chooses a blessing, decides a Saga tactic or solves a circuit. | [Harvest](../web/hunt.js#L10), [eligibility](../web/journey41.js#L19), [tests](../tests/run41.cjs#L56) |
| Arena | Auto pauses on entering a boss room. Choose Fight or Retreat. Watch the ground and tap the lit reaction. Your first trophy shortens future reaction cooldowns. | [Pause](../web/journey41.js#L45), [boss rules](../web/boss41.js#L3), [reactions](../web/boss41.js#L129), [phone](v41-handoff.png) |
| Map and return | A travel objective names the target. The chart counts loose loot and chests in explored rooms. Return Home lights up after the objective, all rooms or the entire walkable field, and all supplies and chests. Rest, optional secrets and blessings are excluded. You can leave earlier. | [Road](../web/travel.js#L69), [state](../web/journey41.js#L122), [victory](../web/endings.js#L20), [clear](v41-cleared.png) |
| Quests > Field orders | From chapter 2, focus one goal and add two with +. Choose from Hunt, Survey, Search and Supply. Each province has four seven-step paths. Earn XP and permanent seals. The next Saga chapter needs one more seal than the previous one. Investigations also count in Gloamwood. The old faction itinerary remains optional. | [Orders](../web/jobs41.js#L33), [claims](../web/jobs41.js#L91), [gates](../web/sagas.js#L330), [board](v41-board.png), [two matching goals](v41-destination2.png) |
| Sites | Routes still transition between linked areas. Open paths have irregular boundaries. Enclosed workshops have dedicated props and stock. Bakery loaves add food, an apothecary still provides a tonic, silver yields bonus gold and forge coals give fuel. There are 32 starting cache arrangements. | [Layouts](../web/sites41.js#L10), [rewards](../web/sites41.js#L88), [terrain](../web/sites41.js#L151), [interiors](../web/sites41.js#L314), [atlas](../web/sites41.js#L403) |

## Rivals

| Opponent | Location | Reaction |
| --- | --- | --- |
| Pack leader | Briarwood den | Snare |
| Pale King | World > Tales > Hunt the Pale King | Decoy |
| Veil brewer | Amber Pass vault | Distill |
| Stoneheart | Frostmere vault | Fracture |
| Cinder mage | Cinder Gate vault | Reflect |
| Orrek | Cinder Gate throne | Disarm |

The field board has 336 orders on 36 destinations. These are combinations of objective rules and locations, not 336 authored storylines. Each objective must be completed in one trip. The main Pale King quest is separate from an ordinary Briarwood clear.

## QA and corrections

- `node tests/nav41.cjs --before` against 4.0 failed 188 of 736 doorway-to-resource routes. `node tests/nav41.cjs` passed all 736 after clipping the quarter-unit grid against chamber outlines and the movement radius. [Navigation log](final41-f.log).
- `node tests/run41.cjs --shots` found a second cause at Amber Pass seed 0. The character reached x=5, the planner tried to go farther and physics clamped the same step. The final test passed all 32 layouts, including 24 post-vault continuations. It also checks started locks, keyboard and touch interruptions, defeat, completion and overlap. Boss kills are injected in this test to isolate navigation. [Full run](suite41-all.log).
- `node tests/boss41.cjs --shots` covered six phase changes, cooldowns, awards, saves, held attack and second-finger reaction. The original second touch did nothing. The fix includes the boss control in the secondary pointer handler. Ranged aggro and trophy receipts were also corrected. [Checks](final41-e.log).
- `node tests/jobs41.cjs` passed 72 phone layouts, 10 bad saves, reload, all 336 order definitions and 96 Saga chapters using 84 deliveries. That progression test simulates stock, encounters and puzzles. Depleted chests and overlapping orders cannot generate duplicate credit. A synthetic fixture originally mutated the active journey under city controls and threw on a render frame. It now uses isolated state. [Checks](final41-b.log).
- `node tests/sites41.cjs` and `node tests/depth4.cjs --shots` covered 32 cache patterns, ten phone views and 5,544 navigation pairs. The HUD check caught the completion text replacing Secured before full exploration. [HUD rerun](final41-a.log).
- `node tests/music30.cjs`, `node tests/audio28.cjs`, `node tests/perf28.cjs` and `node tests/performance.cjs` passed. The music tests cover victory, defeat, pauses and hidden enemies. The performance measurements are from desktop Chrome. [Audio](verify41-a.log) and [rendering](verify41-b.log).
- The Android 16 emulator was in airplane mode with software graphics and audio disabled. The first signed candidate updated 4.0 in place, keeping the level 4 town, stock totals and tracked Pale King quest. [Before](v41-before.png), [after](v41-after.png), [installation](install41-candidate.log). A hands-off playthrough reached the boss and died before input. Its defeat card wrongly marked success. The revised build pauses for Fight or Retreat and removes the false check. [Final install](install41-final.log).


## Final playthrough and delivery

- `node tests/mobile.cjs` originally reached the Academy with 1 coin against a cost of 3 after the local stock rebalance. The touch route now funds the discovery using the same real convoy and trade actions used for construction, then checks the exact gold debit. No resource injection or reduced prices. The replay passed all ten original chapters offline, four convoy clears, three Pale King hunts, research, equipment and reload with 32 dodge taps. [Mobile log](final41-c.log).
- The 129 test scripts in [verify.ps1](../verify.ps1#L11) passed across a parallel run and targeted retests. The earlier logs preserve the three initial failures. Runs [A](verify41-a.log), [B](verify41-b.log), [C](verify41-c.log), [D](verify41-d.log). Retests [A](final41-a.log), [B](final41-b.log), [C](final41-c.log), [D](final41-d.log), [E](final41-e.log), [F](final41-f.log) and [extended routing](suite41-all.log). Individual checks ran at different points in the revision. This is not a second complete run of every script on the packaged binary.
- Final Android check via ADB touch input on the offline emulator. From [Tales](v41-final-tales.png) select the [hunt](v41-final-pale.png), [ride](v41-final-road.png), then [Auto Run](v41-final-auto.png). The [handoff](v41-final-handoff.png) and [second capture](v41-final-paused.png) are byte-identical at 138/138 HP after seven rooms. Tapped Fight, Charge, Decoy and Parry, held Strike, [defeated the king](v41-final-duel2.png) and used Return Home. The [reward panel](v41-final-end.png) showed level 5 and 158 XP. Scroll to see the [last row](v41-final-rewards.png) on short displays. After force-stop and cold relaunch, [town](v41-final-town.png) and [restored town](v41-final-restored.png) show level 5, the same stock and Build a granary. No matching crash or ANR in the inspected log window.
- `node tools/pack.cjs`, `./android/test.ps1`, `./android/build.ps1`, `./android/bundle.ps1 -CheckUniversal` passed. [Build log](build41-final.log) includes Android v2/v3 signing, 84 matching assets, target 36, no requested permissions and zip alignment. The Java compiler reports a deprecated Android API. The unsigned AAB is staging output only.
- Final APK SHA-256 `66A96BD3DD9F7D377918819E378736870D194491D76C703BAA99AD0C0B4E2543`. The final build was installed over the candidate with `adb -s emulator-5584 install -r .\Crownvale.apk` and the installed base APK was hashed. Distribution uses `./tools/package.ps1` with separate hash verification of both versioned downloads.
- Boundaries. No physical-device frame pacing, audible handset mix, year-long human retention, store approval or 320-hour enjoyment claim. Wilderness automation only knows discovered ground. Some layouts share underlying room graphs. The shorter story route deliberately makes the old grind optional.

