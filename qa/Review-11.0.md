# Crownvale 11.0 | Private Android playtest

Version 11.0, build 29. The latest request prioritized understanding the World screen and making repeat play meaningful. This candidate changes all ten areas of the [approved brief](../docs/Crownvale-10.0-Implementation-Prompt.md). The engineering and playtest gates are separate. Human comprehension, phone performance and long-term enjoyment remain open.

## How to choose an expedition

1. Open [World](cv11-actualWorld2.png), then [Find](cv11-newFind.png). For you includes the current goal. If the next goal is a town building, travel is optional. The Journal preserves the clues without taking over navigation.
2. Pick [Iron ore](cv11-actualOre.png) to see destinations that pay ore. The example [pinned ingot](cv11-actualCraft.png) needs a Smithy and three ore. A Briarwood clear gives steel. Steel and ore serve different recipes.
3. Pick [Stories](cv11-newStories.png) for an investigation. Compare the [case and the separate clear](cv11-finalRed.png). The silver pennant starts the case. The boss pays the clear reward. You can finish either objective without completing the other.
4. For a linked challenge, complete a Wild lands route, read the Lantern Roads entry in the Journal, then visit the paired frontier. The [encounter ledger](Encounters-11.0.md) has spoilers.

## Ten decisions and their limits

| # | Implemented and checked | Open evidence |
|---|---|---|
| 1. Controls | [Map controls](../web/atlas.js#L37) and [Find](../web/wayfinder11.js#L190) tested at 262 x 534, 320 x 568, 360 x 780, 390 x 844, 568 x 320 and 640 x 320. [Combat input](../tests/combat11-ui.cjs) covers repeated commit, slip and cancel in both hands. [Density recreation](../android/AndroidManifest.xml#L17) prevents clipping. | Physical touch spacing, large text, cutouts and 30 repeats for every gesture on every layout. |
| 2. Objective | [Destination preview](../web/wayfinder11.js#L134), [case bearings](../web/story11.js#L39), [case result](../web/story11.js#L49) and [trip XP](../web/wayfinder11.js#L60) separate the reward from the clear. [Tracked hunt](../tests/wayfinder11.cjs) and [reload and payout](../tests/focus11.cjs) covered. | 8 of 10 uncoached players predicting progress and explaining failure. |
| 3. Auto | [Combat review](combat11-review.md) covers six weapon families over 27 routes, 416 hits, 85 deaths under stress and five explicit unsafe stops. [Matched damage](../tests/combat91.cjs) covers separate manual, Auto, Assist and dodge cases. [Boss handoff](../web/journey41.js#L58) pauses for a decision. | A safe stop can need manual movement. No exhaustive guarantee for procedural layouts or real thumb interruptions. |
| 4. Danger | [Four more rivals](../web/boss41.js#L110) reward grazing a cloud, baiting a cave-in, entering a ring or countering a backswing. [Demonstrations](../web/battle10.js#L82), warnings and defeat advice tested. | Physical sound, vibration, fairness and recognition on a second try. |
| 5. Gathering | [Predicted clear payouts](../web/wayfinder11.js#L18) checked against [250 frontier combinations, 24 wild outcomes and four dungeon steel fixtures](../tests/ledgers11.cjs#L12). Frontier checks include first and repeat clears, tiers, eligible lower routes, no early payment and duplicate rejection. XP can include extras. | Conditional loot, idle-only balance, retreat combinations and ten live samples across all categories still need broader testing. |
| 6. Craft | [Live station checks](../web/economy10.js#L53) prevent a stale order from charging. [Exact-tier favorites](../web/hall.js#L316) retain their filter. [Craft evidence](work11-review.md) covers last-unit and changed inventory cases. | Timed 20-second find-and-explain test with 10 returning players. |
| 7. Research | [Six school pairs](../web/routes10.js#L3) affect actual routes and rewards. [Work checks](../tests/work11.cjs) exercise four new pairs across 128 configurations. An ordinary path stays available. | Whether players understand the tactical difference before paying. |
| 8. Town | [Supply order](../web/wards7.js#L94) accounts for competing imports. [Placement forecasts](../web/economy10.js#L203) and [street editing](../web/town.js#L406) checked for severed links, thresholds, an inactive heir and capped output. | Unaided diagnosis of zero output and all linked transaction combinations. |
| 9. Places | [20 authored incidents](../web/story11.js#L3) use five recurring rules. [Verdicts](../web/story11.js#L308) affect the next visit. [300 seeded cases](places11-review.md) include save and duplicate checks, with movement traced in 20. The older well investigation retains priority. | Whether returning players can identify a choice from the scenery alone. New cases primarily change a service. They do not each create an entirely different town. |
| 10. Variety | [12 connected challenges](../web/lantern11.js#L3) grant [40 XP once](../web/lantern11.js#L42), [shorter rides](../web/travel.js#L19) and [Highkeep lamps](../web/world.js#L688). [Suggestions](../web/crown10.js#L61) rotate objectives. [Recent journeys](../web/wayfinder11.js#L41) retains up to 32 local records. | No proven 320-hour budget. Timing and route history cannot identify the player's reason for repeating a trip. |

## Manual Android evidence

Used an offline API 36 emulator, software renderer, 720 x 1560, 320 dpi unless stated, with ADB taps, directional swipes, Android Back and reviewed screenshots. These were hands-on emulator checks by the development team. The emulator ran without audio output. No external test players participated.

- Upgrade path on a disposable profile, [10.0](cv11-upgradeBefore.png) to [initial 11.0](cv11-upgradeAfter.png) through successive signed replacements to [final 11.0](cv11-owner.png). Chapter 2, 51 timber, 42 stone, 45 food, 36 gold, the mill and [ingot project](cv11-actualCraft.png) persisted. This was a chained update. No uninstall or save reset.
- Compared [Scout](cv11-clear.png) with [Veteran](cv11-risk.png). Ore changed from 1 to 3 and base XP from 25 to 75. [Back](cv11-back.png) restored the filtered list. A case originally dropped back to [the general hunt](cv11-beforeLead.png). The [restored map](cv11-caseRestored.png) and [corrected bearing](cv11-active.png) now retain the accepted objective. Inspected [amber](cv11-lock.png), saw [blue](cv11-lead.png), left early and verified [unsolved and 0 XP](cv11-receipt.png).
- Fresh profile. Changed the running activity from 320 to 380 dpi. [Clipped controls](cv11-380.png) became [fully visible](cv11-fixed380.png). Repeated with Ash Choir active. [380 dpi](cv11-resume380.png) and [320 dpi](cv11-resume320.png) both restored the same lead at 14 m, paused on the map. Changing Android display size can restart the activity.
- [Ash Choir](cv11-ash.png) followed the [world route](cv11-ashArrive.png), [pennant](cv11-ashOffer.png), [first signal](cv11-pulse.png), [second signal](cv11-bell3.png) and [lasting choice](cv11-choice.png). Chose Lantern path. [Contradictory receipt](cv11-reward.png) exposed a missing XP subtotal. [Failing check](receipt-fail11.log) confirmed a correct save and wrong display.
- Rebuilt, completed [both clues](cv11-blueMap.png) in Alderfall, crossed the river, answered [the deduction](cv11-redRiddle.png), selected [Ranger lodge](cv11-redLegacy.png) and confirmed [level 2 and matching 30 XP](cv11-redPaid.png). The last change then corrected [low contrast](cv11-contrastBefore.png) in the archive. The [measured failure](contrastFail11.log) was 1.11 to 1. [Final installed screen](cv11-contrastAfter.png) shows both services and two saved results. Their clocks read 2m04s and 2m54s. These are game-recorded durations of two assisted QA trips, including time spent looking at controls. They cannot be extrapolated to a campaign length.

## Regression and release evidence

The first [13 focused checks](11-pilot/retry91.csv) missed three failures in the [first 192-test package](11-staged/run91.csv). The Tales control in short landscape had overlapping bounds, the river clue was hidden, and a legacy land state could be rejected. [All six targeted reruns](11-corrected/retry91.csv) passed after correcting them. The complete rounds used five workers apiece.

| APK round | Result | What the next check revealed |
|---|---|---|
| [Initial](11-staged/run91.csv) | 189/192 | The three failures above and a lost case objective on Android. |
| [A](11-ship11/run91.csv) | 193/193 | Resizing with Android density changed could leave blank margins or clip the toolbar. |
| [B](11-ship11b/run91.csv) | 193/193 | [Five late places missing](missed11.log) in a new follow-the-suggestion test. |
| [C](11-ship11c/run91.csv) | 193/193 | Case reward and trip total disagreed. |
| [D](11-ship11d/run91.csv) | 193/193 | The solved-case archive inherited low-contrast text. |
| [E](checks11.csv) | 193/193 | Added archive contrast checks and tested the corrected journal on Android. |

A passing round did not prevent the next hands-on review from finding a problem. The suite covers sampled paths. See the [combat](combat11-review.md), [places](places11-review.md) and [workbench](work11-review.md) reviews for focused commands and scene captures.

### Selected results from the delivered assets

- [Town and recovery](run11-1.log#L62) exercised 396 paid upgrades on 36 building plans, 120 discoveries, eight districts, 100 legal placements, old save migration and corrupted primary recovery.
- [Auto](run11-1.log#L283) covered 32 layouts with reserved chest, interruption, map, manual boss play and Return Home. The separate [stress run](run11-1.log#L300) includes deaths and [handoff tests](run11-4.log#L339) check stationary resume.
- [50 foreground races](run11-2.log#L148) yielded one final resume per cycle. [Arrival and loss](run11-4.log#L201) kept unrelated supplies. [Verdict and malformed save checks](run11-3.log#L411) cover 248 invalid states.
- [Case tracking](run11-1.log#L333), [conditional payouts](run11-2.log#L380) and [case placement](run11-3.log#L447) have separate regression fixtures. These use controlled saves and accelerated actions.

### Reproduction

Use Windows PowerShell with Node, Chrome, Playwright, JDK and Android SDK configured. Use a new empty destination path. The staging script creates the directory. The delivery checks run on the web files extracted from the signed APK.

```powershell
node tools/pack.cjs
./android/build.ps1
./android/test.ps1
./android/bundle.ps1 -CheckUniversal
./tools/stage-apk.ps1 -Destination "$qa/ship11e"
node tools/encounters11.cjs "$qa/ship11e/web/index.html"
Push-Location "$qa/ship11e"
node tools/check91.cjs
node tests/linked-year7.cjs --combined9
node tests/perf28.cjs --soak
node tools/output10.cjs
node tests/performance.cjs --benchmark
Pop-Location
Get-FileHash Crownvale-11.0.apk,Crownvale-11.0-Android.zip
```

- [Android build](build11.log), [determinism](smoke11.log), [universal check](bundle11.log), [162 packaged files](stage11.log), [same signer as 10.0](signer11.log), [installed hash](installed11.log), [crash buffer sample](crash11.log) and [delivery hashes](delivery11.log). Android targets API 36 and declares no permissions. The bundle is unsigned. There was no Play upload.
- [Output test](output11.log) loaded 16 sources and measured nonzero samples for triumph, lament and coronation. This says nothing about speaker mix or headphone transitions.
- [180-cycle stress test](soak11.log) recorded no stale drags or page errors. The sampled scene retained 47 geometries, two textures, 13 programs, 238 materials and five models. JS heap grew from 8,121,536 bytes at round two to 9,800,200 at round 180. Nodes stayed at 668 and listeners at 60. Longer profiling is warranted. Timings under parallel load are unsuitable for a phone comparison.

### Rendering and campaign checks

[Chrome SwiftShader benchmark](benchmark11.log), milliseconds per frame. The [historical 10.0 sample](benchmark10.log) is context only. Hardware load was not matched. No physical-device speedup claim follows from these numbers.

| Scene | 10.0 p95 | 11.0 p50 | 11.0 p95 |
|---|---|---|---|
| Town | 27.5 | 21.1 | 23.9 |
| Capital | 24.2 | 20.8 | 22.3 |
| Forest | 31.2 | 24.8 | 26.7 |
| Dungeon | 22.7 | 20.9 | 21.9 |
| Battery saver | 28.9 | 27.8 | 28.8 |

The [automated campaign result](run11-0.log#L25) persisted victory in 271.6 seconds of script time, with 12 buildings, three upgrades, one discovery and no mastered building. The opening ten chapters can be cleared with very little use of the deeper economy. An important open question is whether real players find reasons to keep building after the first victory. The [empty Android crash log sample](crash11.log) only covers the tested session.

## How much variety was established?

The [route ledger](Encounters-11.0.md) counts 36 standard destinations, 20 optional cases and 12 linked goals. These overlap. The [simulation](offers11.log) follows three 365-selection policies. Following suggestions surfaced 20 frontiers and 13 objective types, up from 15 frontiers before the change. Staying on Alderfall kept that route available while proposing seven alternatives. All three policies had zero consecutive triples of an identical suggested rule. Player choice, battle variation and actual playtime were outside this test.

The [linked progression simulation](linked11.log) completed three 365-win histories, 72 cases, 123 deaths and 1,095 save validations. The separate [mobile script](../tests/mobile.cjs#L1) takes a known route and [advances travel](../tests/follow-road.cjs#L8). Its short run to chapter 10 is evidence that the opening campaign can be traversed quickly. It cannot justify a year of active play.

**Main design risk.** After 20 local verdicts and 12 roads, five case patterns, recurring services and clear-the-boss goals can become familiar. The strongest new decisions are the ones that let players leave with a useful result without fighting that boss. The next content investment should be guided by which of those decisions players actually repeat voluntarily. Increasing costs or stretching travel alone would inflate time without adding decisions.

**Still open before a public release**

1. Recruit fresh and returning players. Test first-trip predictions, crafting recall, manual takeover, loss comprehension, research intent, identifying a town bottleneck and recognizing a changed place without coaching. Record failures as well as successes.
2. Follow voluntary offline play at 1, 10, 30, 60, 100, 200 and 320 active hours. Separate required repeats from intentional farming, self-chosen challenges, time spent lost and exits. Compare equally valuable routes with and without optional suggestions. No human participant in this pass established even the first longitudinal checkpoint.
3. Test an entry-level and mid-range physical Android device for 45 to 60 minutes under matched conditions, including mounted exploration, dense towns, layered effects, process death, cold starts, interrupted audio, vibration, heat, long frames, two-finger gestures and every Back path. Investigate repeated p95 regressions above 10 percent. No claim of zero bugs or store approval.

