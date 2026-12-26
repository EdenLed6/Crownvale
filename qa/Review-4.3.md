# Crownvale 4.3 | Private Android playtest

Install over the existing private test app. Save a recovery code under Settings > Save transfer & recovery first. No uninstall is needed. Package games.crownvale.realm, code 21, minimum API 26, target API 36. The installation APK and Android ZIP use the private test key. Store publication is on hold.

## First session

- After chapter 2, open **Quests** and choose **Bells in the bark**. Una has a choice for you after the lights go out. Each province has a three-part dispute. The first part is a puzzle, the second requires a successful expedition to one of two destinations, and the third combines the two. Each verdict awards XP, one provincial seal and 2 starsteel or 1 insight. Past choices change later testimony and objectives. The journal stays independent of travel. [Android choice consequences](final43-witness.png) and [map leads](final43-lands.png). Source web/echo43.js:3-80,91-187,227-289 and web/sagas.js:330-335.
- Finish a Frontier expedition. After returning, look for three teal detours. The player can ignore them. Active witness routes take precedence. A matching detour earns 1 starsteel and 20 XP. The last four destinations and last mission type are excluded. The map favors less-visited regions. Only a short history is kept locally. Source web/echo43.js:72-85,293-327. [Map](routes43.png).
- Choose **World > Frontiers > Deepmark > Copper galleries**. Prism Deep, Old Vey, Quiet Halls and Lion Rampart also have underground alternatives. Each uses one continuous walkable floor, fog and spatial objectives. Win once underground in each location for 1 bar and 55 XP. These variants share the surface mission and enemy family. Legacy story dungeons retain linked rooms. Source web/under43.js:3-135, web/expanse.js:91-120,309-330. [Entrance option](final43-choice.png).
- **Expedition map > Auto Run > Scout the mist** advances to safe known edges. Take over for bosses and puzzles. New trips offer a torch run, bells, dowsing or lens timing. Trade the completed side trail for a field benefit or keep the extra insight at victory. Source web/frontier43.js:4-161 and web/journey41.js:65-116. [Map trade](frontier43-trade.png).
- **Bag > Relics** lets you exchange a matched pair's passive bonus for an active counter effect. The 40 wardens use 10 formations in distinct phase sequences. When a gold star appears, move there before impact and strike within 2.2 seconds. The ordinary attack remains available when an opening would be unreachable. [Opening](duels43-star.png) and [counter](duels43-counter.png). Source web/duels43.js:3-92,130-171.
- **Highkeep > Charters > Town pairs** assigns two of four named residents. Vary dungeon, wild, frontier and case progress to earn trust. Choose a service at 4 trust, keep both at 12 and use nearby workshops for specialist yields. [Pair](people43-assigned.png) and [decision](people43-choice.png). Source web/people43.js:1-95,126-164.
- **Settings > Controls & accessibility** provides left-hand actions, larger journal text, stronger outlines and softer peaks. [Alternate layout](left43.png). Source web/access43.js:1-21, web/access43.css:1-22 and web/audio.js:29-36,143-155.

## Iterations and corrections

- Rejected extending the original four order categories. The new cases give another seal path while preserving older orders. See [design and critique](../docs/Design-4.3.md).
- Simulated fixed preferences initially covered 20, 19, 17 and 19 regions out of 20. Rotating the offer positions increased each to 20. A second test found that booking a win could change the offer before it paid. The final rule computes the ranking before that win.
- A low-kill lead conflicted with mandatory enemies. Replaced it with a sealed-cache condition. Previously depleted stocks now retain their flag across the new journey. Scout detours no longer time out while actively moving.
- Mobile review exposed a counter out of melee range, low badge contrast, an enemy label clipped by zoom, ambiguous journal button routing and folded controls intercepting hit tests. Fixed and retested. Menus use local controls for case decisions and settings have direct toggles.
- The Android choice showed a bare +1. The test reproduced the missing symbol. The final build uses the inventory's insight graphic. The regression compares the rendered SVG and its size. [Original Android screen](journal43-solved.png) and [corrected APK asset rendering](echo43-choice.png).
- Early underground entrances shared too much geometry. The revised versions use rails, crystal clusters, colonnades, tombs and banners. The player can still recognize the underlying tile grid.

## Verification

142 of 142 distinct scripts in verify.ps1:11 passed across four groups and targeted reruns. [A](run43-a.log), [B](run43-b.log), [C](run43-c.log), [D](run43-d.log), [corrections](run43-retest.log) and [integration](run43-final.log). Initial logs retain failures. The frontier script changed during the first run. Its final before-and-after victory checks passed on the reruns. The 142 scripts were run across iterations, with the final icon change checked separately in the APK assets.

| Command from project root | Evidence |
| --- | --- |
| `node tests/echo43.cjs --shots` | 288 scripted act resolutions, all eight local verdict combinations in every province, six puzzle families, invalid input, no double redemption, save and touch. [Final extracted APK](apk43.log). |
| `node tests/routes43.cjs --shots` | 1,920 simulated choices across four policies, all 20 locations and eight lead types per policy. Offer stability after booking victory. Two viewport edges checked. |
| `node tests/under43.cjs --shots` | 400 seeded layouts, 9,040 reachable node, gate and task positions, first-win payment and touch launch with reload. |
| `node tests/frontier43.cjs --shots` | 1,000 layouts, 80 side trail scenarios, 23 isolated scouting routes, 13,168 reachable cells, 27,538 movement steps. Enemies removed for movement fixtures, boss handoff tested separately. |
| `node tests/duels43.cjs --shots` | 12,000 collision comparisons, 40 wardens, 10 relic pairs, saved warnings, touch, drag, pinch, strike. |
| `node tests/people43.cjs --shots` | Six partnerships, trust milestones, work adjacency, moving citizens, nine invalid saves. |
| `node tests/access43.cjs --shots` | Five screen sizes, left-handed layout, saved preferences, larger journal and compressor parameters. |
| `node tests/mobile.cjs` | Original ten chapters through accelerated mobile controls, 265.5 seconds and 27 dodge taps. This is a regression path. |
| `node tests/gather32.cjs`, `node tests/lands42.cjs` | 688 auto routes with no blocks in the sample. 1,200 terrain generations and 3,600 crossings. |
| `node tests/audio28.cjs`, `node tests/sound42.cjs` | Failed assets, four loop boundaries, 25 scene selections, stereo effects, mute, pause and recovery. |
| `node tests/performance.cjs --benchmark` | SwiftShader browser p95 frame times in ms. [Before](perf43-before.log) and [after](benchmark43.log). Saver 36.0 to 28.7, town 23.9 to 24.1, capital 22.5 to 22.4, forest 30.5 to 30.0, dungeon 22.4 to 22.5. No measured resource growth in the five samples. Saver changed frame scheduling and can render more often on fast displays. Battery impact unmeasured. |
| `node tools/pack.cjs`, `node store/capture43.cjs` | Offline build and [eight staged portrait images](store43.png). All web JS files passed node --check. |
| `./android/test.ps1`, `./android/build.ps1`, `./android/bundle.ps1 -CheckUniversal` | [Smoke](smoke43.log), [release](release43.log). 102 asset matches, no requested permissions, signature v2/v3, alignment, universal conversion. Java deprecated API and browser Three.js legacy bundle warnings remain. |
| `node tests/ios43.cjs` | [87 local resources, 12 embedded clips, simulated checkpoint eviction and lifecycle](ios43.log). [Native source](../ios/README.md). No macOS build. |

## Android upgrade and manual control checks

Ran `adb -s emulator-5584 install -r .\Crownvale.apk` in airplane mode. [4.2 save](upgrade43-before.png) and [first 4.3 upgrade](upgrade43-resume.png) produced pixel-identical Alderfall maps with 5% progress, Wood First and the same active mission. Enabled [Scout the mist](upgrade43-scout.png), returned to the level 5 town and used touch to solve the [first light puzzle](journal43-puzzle.png).

Rebuilt for the missing icon, installed over that candidate and kept the verdict, the additional insight and [act two](final43-act.png). Inspected the journal, opened the world, selected the [underground option at risk 1](final43-choice.png), traveled via the [toll gate](final43-walking.png) and walked using the joystick. [Before movement](final43-under.png) and [after](final43-walk.png). No matching application crash in the emulator crash buffer. The reward symbol regression ran against the extracted final APK in Chromium. The saved decision was not reversed to repeat that choice on the emulator.

[Final installed APK](install43-final.log) SHA-256 `DA045449AD6E7D97B9BDB1A847E9BB2759F2583B6BE8BBDF6D02CDAC1043E8BE`

## Limits and next decisions

- The campaign can finish well before 320 hours. There is no forced delay. Four policy simulations measure coverage only. Local choices, field conditions and puzzle rules recur. Test their appeal over 1, 5, 20, 80, 160 and 320 active hours with the [blank playtest diary](Playtest-4.3.csv). A high number of voluntary repeats can be a sign of mastery. A high number of forced repeats should trigger redesign.
- Real Android handsets still need sustained play, interruptions, touch, riding, audio listening, heat, battery, TalkBack and font-size testing. The Android emulator had audio disabled. The larger text setting covers the journal. Full nonvisual play remains open.
- No human year-long study, line-by-line recertification of all historical code, native iOS run, production signing, store submission or approval. See [release gates](../docs/RELEASE.md).
