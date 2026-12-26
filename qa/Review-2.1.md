# Crownvale 2.1 | Private Android playtest

**Hold public release.** The build is suitable for a hands-on private trial. The evidence does not support advertising 320 hours or guaranteeing retention. The most important remaining question is whether players enjoy the recurring objectives after they understand the systems.

[63 findings with individual outcomes](../Crownvale-2.1-Review.html) | [Android screens](Android-2.1.png) | [Purchase and worker screens](Upgrade-2.1.png) | [Other screens](Scenes-2.1.png) | [Full suite](verification21.log) | [Release gates and iOS checklist](../docs/RELEASE.md)

## What to try

On a new save, open Quests and build a sawmill. Claim the reward, then enter Briarwood. Tap a roof or open Upgrades. A green arrow means ready, a bag means supplies are missing, and a lock identifies a prerequisite. The number on each site is its rank. The first figure in the detail screen is stock and the second is the price.

Pin one building or discovery. The pinned card shows the deficit on departure and return. Tap it to reopen the project. The pin clears when paid. Back restores the previous list position. Workers holds the foundry, road maps and vaults. Open Ranks on a building to choose a trade or guard specialization. See web/hall.js:43-79,104-118, web/domain-ui.js:4-48,103-130 and tests/target21.cjs.

## Interface critique and fixes

The former menu sent a buyer back to town. The new regression first failed with "purchase lost selection". It now verifies the new rank, receipt, same building, history, collection, scroll and reload. A separate check caught an inaccessible side-quest shortcut during simplification. It was restored and the existing puzzle route passed. The hidden portion of the research tree can be expanded without changing the current school. See verification21.log:57-65,93-104.

| Screen | English words before | After |
| --- | ---: | ---: |
| Opening quest | 54 | 13 |
| Upgrades | 50 | 17 |
| Highkeep | 42 | 23 |
| Research | 63 | 22 |
| Workers | 119 | 28 |
| Armory | 67 | 21 |
| Dungeon briefing | 78 | 17 |
| Field guide | 196 | 50 |

Measured by `node tests/clarity21.cjs` on the initial scrollable card at 360 x 740. Numeric tokens and punctuation are excluded. The comparison uses the local 2.0 backup. The [raw counts](clarity21.log) include three more screens. Short labels remain beside important icons. The cost of keeping every building available is a long unfiltered catalog. Its height went from 2,934 to 2,144 CSS pixels. Observe whether first-time players notice the filters.

## Campaign and difficulty

- A recommended assignment considers the last four goals. A stage can end in battle, a refuge, a trail, a seal or a treasury. Eight field encounters support 16 decisions. Six floor plates make a route puzzle with 24 paths in 192 seed checks. The route test taps the wrong star, reloads halfway through and completes the puzzle. See web/sagas.js:812-875,919-977,1000-1054 and verification21.log:66-87.
- The first variety pass looked good on main objectives but hid a run of 90 fight finishes in one province. The second pass added the last three completed endings to the save. The selection changes the final room and its interaction while retaining named bosses and wager conditions. Tests cover old saves, invalid finish history and uninterrupted routes.
- Four policies skipped tactical offers, took the first option, took the second, or alternated. Each cleared 672 missions and 1,054 stages. The maximum repeated stage goal was two, the maximum identical finish was three, and every window of 20 stages included at least nine goal and finish pairs. There were 40 or 41 different pairs overall. Players can still voluntarily repeat contracts or choose one faction. These are observations on deterministic routes, not global limits. See [four runs](pacing21.log), tests/pacing21.cjs and web/sagas.js:853-875.
- Return hunts vary tracking routes, quarry and visibility. Early ambush gives more steel but requires the player to finish both the hunt and the local objective. There are nine named targets across the original three lands. See web/wild.js:145-230, web/horizon.js:134-197 and tests/roaming21.cjs.
- Flanking, strike timing and counters matter. Holding Strike alone lost all 12 regional finales in the measured setup. The prepared solver cleared 4,245 combat rooms in 45,241 simulated seconds. Town levels, movement between rooms and puzzle solutions were supplied by the test. See web/hero.js:212-322, web/hunt.js:108-145 and [combat output](combat21.log).
- A permanent choice after the knight falls grants 18 health or two insight per saga. The fight remains mandatory. See web/realm.js:72-82 and tests/return21.cjs.

## Economy and the 320-hour target

The 2.0 builder profile required a median 159 funding replays. The shortage was concentrated in the first province. A general production buff would have made waiting more profitable. Instead, unique regional work, trial, story and companion completions grant construction supplies. Rewards earned early are released when the prologue ends. Repeat contracts cannot farm the grant. The extra supplies can still accumulate for players who ignore town development. See web/sagas.js:316-339, web/rules.js:163-178 and tests/year.cjs:7-19.

All five strategies had zero median extra funding replays across 1,000 modeled campaigns. The fixture starts with a level-three keep, assumes successful expeditions and provides the original trial stars. These results apply to the frontier economy. The prologue bot still repeats the same convoy and hunt. The simulation does not capture novice mistakes, the cost of every possible duplicate building or actual human spending. See verification21.log:15,21-27 and [the previous report](Review-2.0.md).

The extended offline controls run reached Highkeep 4, 15 buildings, 11 paid upgrades, one discovery and a rank-two sword at 602 seconds. No building had reached rank five. This was an automated, optimal prologue route on the 2.1 build just before pinning was added. It deliberately repeated Briarwood and the pale hunt. That behavior exposes a short, repetitive path for speedrunners. The separate final-build run completed the ten prologue chapters in 256 seconds, with 41 dodge taps and a save reload. The frontier chapters remained to be played. See [the ten-minute record](ten-minutes21.log) line 60 and verification21.log:135-136.

At 320 hours per year the daily average is 52.6 minutes. If 20 percent goes to town management, 1,054 stages would need to average 14.6 minutes each. Even the explorer route would need 13.4 minutes per stage. Simulated combat alone totals about 12.57 hours. Most of the target remains unaccounted for. More combinations do not automatically justify the required play time.

Settings estimates time between input events on the device starting with this update. It drops gaps longer than 45 seconds and breaks the interval on suspension. Long thoughtful pauses or sustained holds can be undercounted. There is no automatic upload, daily streak, waiting period for missions or penalty for absence. See web/hall.js:81-90 and web/game.js:153-155.

## Android, performance and audio

The test emulator ran Android 16 with SwiftShader, two cores and airplane mode. A 2.0 town updated to 2.1 without clearing data. Level two, chapter two, seven buildings and resources survived. A discovery cost three coins and one insight. The saved discovery, town and adjusted music level survived cold starts and later builds. The final APK was also installed with `adb -s emulator-5584 install -r .\release\android\Crownvale.apk`. The installed base.apk SHA-256 matched the signed artifact. See [package identity and contents](device21.log). See [before](v21-before.png), [purchase](v21-purchased.png), [reload](v21-reload.png) and [mixer](v21-soundrestore.png).

The final device exercise pinned Highkeep, used Android Back, restarted the process and entered Briarwood. The trip earned four timber. The deficit fell from 39 to 35 and the card opened Highkeep with 69 of 104 timber. See [departure](v21-travel.png), [return](v21-return.png) and [detail](v21-trackedsite.png).

| Stationary town sample | Frames | Median | p95 | Android janky frames |
| --- | ---: | ---: | ---: | ---: |
| 2.0 | 364 | 77 ms | 113 ms | 89.29% |
| 2.1 final | 885 | 34 ms | 48 ms | 27.80% |

These are separate `adb shell dumpsys gfxinfo games.crownvale.realm` samples after resetting counters. Host load and sample sizes varied. The emulator still drops frames. Chrome software rendering reported 20.2 ms median for the starter town and 20.9 for 108 buildings. The depth and picking tests checked camera changes and resource disposal. See [final frame counters](frame-final21.log), verification21.log:48-54 and web/world.js:118-137,190-217,715-750.

The APK carries a 48-second instrumental, a 36-second environmental recording and 12 seconds of sampled effects. The music rests between plays. Settings has a master switch and three independent sliders. Offline cache and embedded HTML produced a nonzero audio signal, muted the buses and resumed after suspension. The emulator ran with audio output disabled. Phone speakers, headphones, Bluetooth, interruption handling and fatigue from repetition still need listeners. See web/audio.js:18-87 and verification21.log:64-65.

## Release decision and field test

The [interactive review](../Crownvale-2.1-Review.html) covers 41 implemented findings, 18 items for further review and four external release gates. Public signing, publisher contact, hosted policy, real tester evidence and native Apple work remain open. No external release occurred. The game is in English. Screen-reader-only traversal and physical reach remain unverified.

Run private sessions on a slower and a faster Android phone. Start from a fresh save and separately update a copied 2.0 town. Do not explain the icons first. Observe the first construction, the first blocked upgrade, a pinned resource trip, a research purchase and Android Back. Record wrong turns, time to success and whether the player can explain the benefit before paying. Ask returning players after a week to resume unaided. At 5, 20, 80, 160 and 320 active hours, record repeated tactics, abandoned goals and which choices still change play. Include players who quit. Investigate any repeated mandatory grind or case where a player cannot locate the next task before committing to a public release.
## Reproduce

Run from the workspace root with the project Node, Chrome and Android toolchain available. The main suite loads the configured Playwright modules and runs the expedition, economy, visual bounds, sound, save, packaging and Android checks. The two optional screenshot and clarity commands use the same Node module path. The comparison needs the previous local backup.

| Command | Evidence |
| --- | --- |
| `./verify.ps1` | [Main test log](verification21.log) |
| `node tests/mobile.cjs --ten-minutes` | [Extended prologue and building route](ten-minutes21.log) |
| `node tests/clarity21.cjs` | [Screen measurements](clarity21.log) |
| `node tests/pacing21.cjs` | [Four route strategies](pacing21.log) |
| `node tests/variety.cjs --touch` | verification21.log:66-87 |
| `node tests/target21.cjs` | verification21.log:61 |
| `node tests/sound21.cjs` | verification21.log:64-65 |
| `node tests/flows.cjs --store` and `node tests/landscape-store.cjs` | [Store captures](captures21.log) |
| `node tools/review21.cjs` and `node tests/review21.cjs` | Search, filters, images and mobile bounds across all 63 findings |
| `./tools/package.ps1` | Two ZIP archives with per-file hash checks |

The device test used an emulator with a persistent test profile and a prior signed installation. The first 2.0 to 2.1 check and subsequent 2.1 revisions used the same identity. The changed audio level survived relaunch on an earlier candidate. The final APK checks repeated town restoration and the new pinned trip. Raw source-loaded web pages on the file protocol omit audio. Use the packed HTML, a local server or the APK. The private distribution archive excludes keystores and the original audio transfer files.
