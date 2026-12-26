# Crownvale 1.3 | City and difficulty QA

**Decision.** Ready for private Android playtesting. Pacing remains the biggest open question. An automated route with advance knowledge of every puzzle and exact dodge timing can still finish the royal story quickly. The city and trial goals continue beyond it. A human session study is needed before setting retention or playtime targets.

## What changed

| Surface | Rule or check | Evidence |
| --- | --- | --- |
| Passive income | A level-one sawmill banks 2 wood in 600 seconds, down from 100. Three batches fit in storage. No timer pays steel. | web/rules.js:153-162, tests/city.cjs:5-11 |
| Supply farming | Entering again after retreat leaves harvested nodes exhausted. Victory restores them for the next trip. | web/rules.js:224-239, web/hunt.js:10-25, tests/city.cjs:22-25 |
| Provisions | Foes drop no food. Non-keep upgrades add 6 food per current rank to the material cost. | web/hunt.js:27-49, web/rules.js:55-60, tests/city.cjs:12-16 |
| Progression | The four keep upgrades cost 8, 13, 19 and 30 starsteel. The first two also need two and three wilderness keepsakes. The last two need distinct buildings, districts and trial stars. | web/rules.js:55-88 |
| City | 14 building types, 5 tiers, 4 annexes and 5 decoration brushes. Twenty charters unlock four mutually exclusive council bonuses. | web/rules.js:4-21,88-115,184-222, web/town.js:50-171 |
| Combat | The first leader defeated continuous Strike in 4.4 seconds in isolation. Seven timed dodges won in 9.6 seconds. Thirty skilled scenarios passed at three frame intervals. | verification.log:6-8, tests/combat.cjs:20-52 |
| Contracts | Elite runs cost 18 food. Ironwood tests counters, Copper Tithe checks both guards, Ashless Flame requires avoiding damage, and The Empty Flask forbids healing. | web/progress.js:54-85, tests/oaths.cjs:4-36 |
| Motion | Construction rises into place. Puzzle pieces settle, mismatches shake and successful matches light up. These animations honor reduced motion. | web/civic.js:21-72, web/puzzles.css:120-135, tests/puzzles.cjs |
| Puzzles | Symbols, line totals and state changes provide feedback. Hints are optional. Test coverage includes incorrect choices, editing, keyboard focus, reduced motion and rotated sky clues. | web/puzzles.js:15-136, verification.log:18 |

## Balance evidence

The initial 1.3 pass finished the ten-chapter story in 138.9 seconds with six clears and 25 dodges. Its final stock was 47 wood, 107 stone, 284 food and 237 coins. See [initial route](first-pass.log). This is a development baseline, separate from the published 1.2 economy.

After reducing stacked payouts and requiring a granary and stables, the [second pass](pre-food-suite.log) finished in 266.4 seconds with eleven clears and 47 dodge taps. At chapter 5 it had 12 wood, 12 stone and no steel. At chapter 10 it had 15 wood, 28 stone, 143 food, 80 coins and one steel. At [602.1 seconds](before-food.log), this build had 284 food despite funding 15 buildings, all districts and a fourth-tier Highkeep. The next revision removed automatic food drops on kills, reduced trial provisions and added food costs to upgrades.

**Cost of a finished capital.** Starting with both cottages, adding one of each missing plan, acquiring all four districts and raising all 15 buildings to tier five costs 9,620 wood, 8,102 stone, 4,668 food, 2,980 coins and 326 starsteel. This excludes equipment, training and consumables. The 74 transactions are ten new structures, four district purchases and 60 upgrades. See web/rules.js:4-20,50-60,89-94. The steel total consists of 70 for Highkeep, 238 for 14 other buildings at 17 each, 9 for their initial plans and 9 for the four districts. The [late city preview](city-preview.png) uses supplied QA inventory for the rendering and save test in tests/showcase.cjs. See [showcase.log](showcase.log) and the [puzzle boards](puzzles-preview.png).

**Trade-off.** The high costs give hard victories more value. Repeating efficient early convoys to fund later work can become repetitive. The next human playtest should compare a convoy route with elite contracts and measure where players first feel stuck.

## Android acceptance

- A headless Android 16 emulator with SwiftShader and airplane mode enabled ran `adb install -r Crownvale.apk`. The first 1.3 build restored the previously interrupted Gloamwood journey with 18% mapped, one light and the same supplies. Compare [before](v12-pre.png) and [after](v13-recovered.png).
- The first garden preview was obstructed by the keep. The revised design camera and cleared planning area make it visible. See [before](v13-garden.png) and [after](v13-placement.png). The camera revision placed and recolored the garden. See [style](v13-color.png).
- The touch-fix package before the food revision had SHA-256 `12C7F93E6A9E443C0762C48CDCD23962DD1DF6A2550D9206683490605EB7043E`. Installing it over the preceding 1.3 revision retained the garden and balances on [cold launch](v13-after-relaunch.png). A finger lift originally triggered a second menu. The correction passed [single tap](v13-single-tap.png) and tests/touch-city.cjs. The emulator also passed [puzzle progress](v13-puzzle-progress.png), [all eight matches](v13-puzzle-ready.png) and [reward](v13-puzzle-reward.png).
- The delivered APK SHA-256 is `ED3C75DE1BE186BD1173BDCED441E1C29AA61F677484A9CF3D36A020DF258289`. Airplane mode stayed enabled for the final update. `adb install -r Crownvale.apk` succeeded. Version 1.3 code 4 opened from a cold launch at level 2 in chapter 2. The [previous city](v13-prefinal.png) and [updated city](v13-final.png) both have 65 wood, 54 stone, 55 food, 35 coins and the same garden. One tap opened the garden. Its tier-two price rose from [18 food](v13-prefinal-cost.png) to [24 food](v13-final-cost.png), still requiring a second-tier Highkeep and one starsteel.
- `./verify.ps1` passed, including the offline campaign, smoke builds, APK checks, staging AAB conversion and all 34 matching assets. The ten-minute run used the final economy. A later fix hid undiscovered actors before the first frame. The full campaign and APK include it. Final touch, layout, puzzle and migration checks are in [camera-touch.log](camera-touch.log). Physical devices, human playtime, audio, heat and store approval remain open.

### Performance risk

On the headless Android 16 emulator with SwiftShader, short city samples from `adb shell dumpsys gfxinfo games.crownvale.realm` after separate counter resets showed a 150 ms median frame time on [High](v13-settings.png) (149 of 151 frames classified as janky) and 44 ms on [Battery saver](v13-low.png) (193 of 207). The emulator used two cores and software graphics while a separate browser campaign was running. These samples indicate a risk and do not predict phone frame rates. Profile the same capital on physical hardware before release. Graphics settings change render resolution, shadows and scheduling (web/world.js:81-82, web/game.js:507).

## Ten-minute route

`node tests/mobile.cjs --ten-minutes` uses the offline mobile interface, with no injected resources or waiting for production. The bot knows the puzzle solutions, holds Strike while reacting to warnings, completes the three open lands, trades, funds expansion and then improves town buildings. It samples at the first tap after ten minutes and finishes the current project. See [full timed route](ten-minutes.log). The charter count measures eligible objectives, including unclaimed seals.

The revised route reached chapter 10 in 262.2 seconds, with 11 clears and 46 dodge taps. It had 15 wood, 28 stone, 87 food, 80 coins and one steel. The previous route had 143 food at this milestone. Existing saves retain prior balances, buildings and story progression. This test starts a fresh kingdom in a separate browser profile.

| Measure | Before food revision | Delivered economy |
| --- | ---: | ---: |
| Elapsed at sample | 602.1 s | 601.1 s |
| Victories | 26 | 26 |
| Highkeep | 4/5 | 4/5 |
| Buildings at maximum | 0/15 | 0/15 |
| Charter objectives met | 11/20 | 11/20 |
| Trial stars | 3/12 | 3/12 |
| Wood / stone / food / coins / steel | 78 / 88 / 284 / 47 / 6 | 28 / 48 / 72 / 24 / 5 |
| Food just after the project funded by convoy 13 | 261 | 59 |

The two snapshots fall on opposite sides of a purchase. Use the last row to compare the same project. See [before](before-food.log) and [after](ten-minutes.log). At 499.8 seconds the new run had only three food and one coin. It continued without a timer or paid refill. One route demonstrates feasibility, not typical human pacing. A second run with the visibility fix completed the campaign in 263.2 seconds with 47 dodge taps (verification.log:51-52).

