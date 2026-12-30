# Crownvale 28.1 | World map restoration

**Android playtest, version code 54.** Install over 28.0. Keep the existing app installed to retain offline saves.

## How to play

| Goal | Route |
| --- | --- |
| Regular trip | Tap a destination. The 26.0 preview shows the objective, payout and departure action. |
| Pale King | Select the special hunt at Briarwood. Pack Leader remains the ordinary dungeon. |
| Five Briarwood adventures | World > Tales > Briarwood stories. Tap the inn, captain's tent, wagons, flask or gate on the local map. |
| Short levels | World > Oaths > Local challenges. Pick a region, then start the next level. |
| Stars | World > Trials after chapter 10. Each star keeps its objective from 28.0. |
| Regional contracts | World > Sagas. Opening Sagas from an eligible selected location also brings its side job into Sagas. |
| Recruited companions | World > Saga party. The roster contains characters in the offline game. |
| Active investigation | Follow the named landmark, including moving clues for The Empty Bed. |

## What broke

The earlier test only checked that the toolbar had returned. The 28.0 destination code still inserted local challenges, a contract and the adventure selector into the hunt's scroll area. A tool quest could mark both the tool and Quests. Tracking stars could point at a normal dungeon. These changes were visible in a matching save and viewport.

| Version | Opening | Briarwood | Tracked hunt |
| --- | --- | --- | --- |
| 25.0 | [World](evidence/28.1/history/25-start.png) | [Pin](evidence/28.1/history/25-brief.png) | [Hunt](evidence/28.1/history/25-pale.png) |
| 26.0 | [World](evidence/28.1/history/26-start.png) | [Pin](evidence/28.1/history/26-brief.png) | [Hunt](evidence/28.1/history/26-pale.png) |
| 27.0 | [World](evidence/28.1/history/27-start.png) | [Pin](evidence/28.1/history/27-brief.png) | [Hunt](evidence/28.1/history/27-pale.png) |
| 28.0 | [World](evidence/28.1/history/28-start.png) | [Pin](evidence/28.1/history/28-brief.png) | [Hunt](evidence/28.1/history/28-pale.png) |
| 28.1 | [World](evidence/28.1/mobile26/281-360-start.png) | [Pin](evidence/28.1/mobile26/281-360-brief.png) | [Hunt](evidence/28.1/mobile26/281-360-hunt.png) |

The [destination builder](../web/atlas.js#L112-L188) follows the earlier hierarchy. [Tool badges](../web/atlas161.js#L31-L42) and [quest routing](../web/map175.js#L6-L21) point to the relevant activity. The main map keeps 26.0's Saga party wording. The [local adventure map](../web/valley280.js#L64-L87), [challenge board](../web/map270.js#L75-L121) and [contextual contract](../web/sagas.js#L861-L868) preserve access to subsequent content. There is no rollback of the save schema, rewards, combat or city simulation.

## Comparisons and corrections

1. Extracted the bundled web assets from all four historical APKs and captured the same situations in Chrome with touch input. The regression in `node tests/atlas281.cjs` first found three unrelated entries on the hunt sheet. It then caught the outdated Local challenges hint for stars, which was also in the building requirements. Both were corrected. The first standalone city run loaded the previous HTML. Repacked with `node tools/pack.cjs` and verified the city test and staged build.
2. A desktop-rendered comparison caught the stale Trials text even though the broad gameplay suite passed. For the Android comparison the browser used the Pixel 5 user agent to activate the same canvas path as the Android game. At 320x568, 360x740, 412x915 and 640x360, 12 scenes each covered the map, destination, hardware Back handler, zoom, layers, journal, tracked hunt, wolf preview, return and trial tracking.
3. [48 comparison rows](evidence/28.1/mobile26/comparison.csv) matched every visible button action, enabled state, label, layer, scale, camera offset, destination and tracked quest tested. 46 PNG pairs were byte-identical. The other two differed by one pixel in Frontiers and ten pixels on the return from the hunt. Both [matched exactly](evidence/28.1/recheck/comparison.csv) with software rasterization. The comparison retains strict byte equality. Reproduce with `node tools/compare-atlas281.cjs <26-web> <28.1-web> <output>` using the unpacked web roots. The checked-in script selects software rasterization. Set `ATLAS281_CASES=360-frontier,640-return` for the narrow check.
4. Test routes were updated for the separate levels board, single primary badge, story access through Tales and the Trials button. Coverage includes lock gates, paid and free trips, opening the right region, return to the selected pin, all five stories and touch targets in portrait and landscape.

## Android checks

On a disposable API 36 emulator at 1080x2400, used taps and Android Back via ADB. Wild Lands and Frontiers produced byte-identical screenshots on 26.0 and 28.1. The visible changes on the later Briarwood pin include the newly earned route marker.

- [26.0 pin](evidence/28.1/pin26.png), [28.0 pin](evidence/28.1/pin28.png), [28.1 pin](evidence/28.1/pin281.png).
- Started [Level 1 in 28.0](evidence/28.1/step28.png) and updated to the first candidate mid-trip. [Resumed](evidence/28.1/step281.png), followed the tracks and [earned 15 XP](evidence/28.1/won28to281.png). Installed the final build and verified [Level 2 unlocked](evidence/28.1/level281.png). Closing challenges restored the selected pin.
- Opened [Briarwood stories](evidence/28.1/valley281.png), selected the [caravan](evidence/28.1/cart281.png), and used device Back to return to the local map.
- On a separate 28.0 install assigned [Wren](evidence/28.1/sent28.png) and [tracked an investigation](evidence/28.1/tracked28.png). Ran `adb -s emulator-5596 install -r Crownvale.apk` directly to the final 28.1. Verified [Wren](evidence/28.1/wren281.png), the [marked inn](evidence/28.1/follow281.png), [its investigation](evidence/28.1/hearth281.png) and [Back](evidence/28.1/back281.png).
- `./android/startup-test.ps1 -Serial emulator-5596 -Count 24 -Evidence qa/evidence/28.1/startup.txt` passed, including the Work tap and [zero new ANRs](evidence/28.1/startup.txt). No matching game crash or ANR in the checked logs.

## Build and results

- `node ios/prepare.cjs`, `./android/build.ps1`, `./android/test.ps1`, `./android/bundle.ps1 -CheckUniversal` passed. The Android package verified 298 assets, no requested permissions, target 36 and the previous signing certificate. The ZIP's sole file and all three published APK copies have the same [SHA-256](checksums281.txt).
- `./tools/stage-apk.ps1 -Destination $out` produced the same standalone HTML from APK assets. From each staged directory, `node tools/check91.cjs` passed [303/303 on the candidate](evidence/28.1/candidate.csv) and [303/303 on the release](checks281.csv). Logs use final- for the candidate staging folder and release- for the published build, with .txt appended.
- These checks cover specific paths and saves. They do not establish every player's comprehension, all historical save states, physical-device performance or native iOS behaviour. The first-run objective panel inside an older short challenge still includes the city task and repeats its objective. That panel is separate from the restored World map.
