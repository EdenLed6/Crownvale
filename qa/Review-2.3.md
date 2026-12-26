# Crownvale 2.3 | Field review

**Private Android test build**. The hybrid design keeps the original campaign and outdoor maps. Frontiers is a separate, replayable set of regions with its own exploration, combat and rewards. The game remains offline.

[14 annotated screenshots](../Crownvale-2.3-Review.html) | [Upgrade log](install23.log) | [Final device build](install23-final.log) | [Suite log, including initial failures](verification23.log) | [Focused reruns](final23.log)

## Design and criticism

| Player problem | Change and evidence | Remaining limitation |
| --- | --- | --- |
| Traveling felt like a static detour | The world view and travel camera use the same 3D terrain, route curves, castle and character. [Atlas](../web/atlas.js#L196) | It is an animated route with decisions. Movement becomes free at arrival. |
| Destinations looked interchangeable | 20 terrain profiles, including flooded works, shifting visibility, cliffs, tombs and woodland. Each uses its own terrain rule. Searches, escorts, hazards, signals and hunts use seeded locations. [Generator](../web/expanse.js#L38) | The loop of three tasks followed by a warden repeats. There are 12 task families. |
| Repeated enemies | Each region has five base enemies, ten adaptations including the base form and two alternating wardens. Five challenge tiers. 100 base enemies and 40 bosses share 23 body types, with 21 attack patterns. [Roster](../web/bestiary.js#L4) and [adaptations](../web/bestiary.js#L66) | The 50 variants per map share silhouettes. They are not 50 independently modeled species. |
| Unclear loot | A landmark previews the first relic. It confers a permanent benefit once. Subsequent wins give materials, steel, ore and research insight. [Rewards](../web/expanse.js#L112) | Twenty named relics use seven benefit categories. Repeated clears do not multiply the passive bonus. |
| Room titles spoiled exploration | Unvisited doors show a question mark. The map distinguishes visits and position. The older dungeons gained alternative branch placements, orientation and cache contents. [Doors](../web/guide.js#L107) | Original campaign shrines and camp objectives remain. |
| Symbols without purpose | A brass key identifies locks. The gate panel shows the outcome before the first move, including insight or practice. Pressure plates have an ordered route. [Vaults](../web/vaults.js#L125) | Jewelry and some rare materials still have gemstone icons. |
| Confusing menu jumps | The bag manages equipment. Each workshop has a service tab. The journal holds goals and claims. Return receipts close to town. [Services](../web/hall.js#L116) | Opening a locked service requires locating or building its workshop. Settings and the saga book retain internal detail views. |
| Build tools scattered | Models, costs, income intervals, editing, street tools and land purchases share one drawer. [Build](../web/town.js#L513) | The 36-plan catalog still needs horizontal scrolling. |
| Decorative bridge and disconnected walls | Road approaches share the crossing with moving town traffic. Walls meet gates and flags. Portcullises respond to traffic on both axes. [Routes](../web/civic.js#L95) and [gates](../web/town.js#L232) | The city is a management view. The bridge carries simulated traffic. The player controls the hero in the field. |

The biggest benefit is a concrete reason to choose each destination. The main cost is screen density on small phones. Adding more enemy names alone would do little for repeat play. The most useful next observation is whether players change routes and combat tactics voluntarily once they have the first relics.

## Verification

- Ran `./verify.ps1` in stages. Initial failures and their fixes are preserved in the logs. Resumed the remaining scripts after targeted checks instead of restarting successful tests. Repacked with `node tools/pack.cjs` after game changes.
- `node tests/atlas22.cjs` found duplicate Wild Lands controls and clipped route labels. The atlas now has one selector and passed 16 previews and 12 screen sizes. `node tests/world23.cjs --captures` checks another five sizes, all 20 new markers, the actual walk, danger selection, casting and a restored expedition.
- `node tests/expanse23.cjs` found an unsafe missing-node import. After validation changes it passed 1,000 layouts, walkable paths and 40 scripted clears, including escort movement, both boss rewards, corrupt imports and repeat payout prevention. It moves the hero directly for objective tests and applies damage directly to isolate progression.
- `node tests/bestiary23.cjs --captures` separately exercised 5,000 combinations, 140 model fingerprints, live warning zones and combat. The scripted dodge strategy won 80/80 boss duels, holding attack won 15/80. This measures the script, not human difficulty.
- `node tests/targets23.cjs` reproduced the door intercepting shrine taps in eight cases. After moving the north button, all 192 combinations passed hit testing. The campaign replay subsequently passed the affected chapter.
- `node tests/editor23.cjs --captures` and `node tests/stations23.cjs --captures` covered editing, cancellation, both gate directions, the crossing, workshop access, actions outside their owners, old save import and phone layouts.
- `node tests/clarity21.cjs` compared English word counts with 2.0 at 360 x 740. Journal 54 to 18, upgrades 50 to 17, research 63 to 27, workers 119 to 31, bag 54 to 20. These are DOM counts. The new catalog contains 174 words across all scrollable cards. This is a text-density measure, not a usability study.
- `node tests/sound21.cjs` verified embedded and offline audio signal, effects, three volume buses and resume. `node tests/performance.cjs` passed the browser rendering budget and cleanup checks. The Android emulator ran without audible output. Device speakers, thermals and battery life remain unmeasured.
- `adb -s emulator-5584 install -r .\release\android\Crownvale.apk` succeeded in airplane mode. The first 2.3 candidate upgraded the 2.2 kingdom. The final candidate updated that installation. Level 2, chapter 2 and supplies 69 / 54 / 53 / 32 remained intact. Cold launch restored Witchlight at 4 percent surveyed. [Before](v23-upgrade.png), [after](v23-final-restart.png), [resumed](v23-final-resume.png).
- `node tests/review23.cjs` verified all 14 embedded captures at four screen sizes.

## Release limits

The automated 96-chapter progression checks substitute some outcomes. The touch campaign accelerates travel. The economy simulation does not establish 320 hours of enjoyable play. Measure actual session lengths, repeat decisions, abandoned objectives, equipment usage and frustration in voluntary offline playtests. Test upgrades and recovery on physical phones before public release. [Release checklist](../docs/RELEASE.md).

## Final artifact

- `node tests/mobile.cjs` passed all ten opening chapters in an automated 222.8 seconds with 37 dodge taps. The test finished with 12 buildings, 3 upgrades, a level 2 sword, one discovery, 3 keepsakes and 3 hunts. Victory persisted. This accelerated replay uses route knowledge and is unsuitable for measuring play time. See verification23.log lines 279-281.
- `./android/test.ps1`, `./android/build.ps1` and `./android/bundle.ps1 -CheckUniversal` passed. The APK uses v2 and v3 signing, with 57 matching assets and no requested permissions. The compiler reports use of a deprecated API in RealmActivity.java. The AAB is unsigned. No store upload was attempted.
- APK SHA-256 `88F7F562563500F8C3E66255BE84D8F617787F9754D7113772107F4600882AFD` matched the installed emulator payload.

