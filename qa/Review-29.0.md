# Crownvale 29.0 | World restoration playtest

Install [29.0 APK](../Crownvale-29.0.apk) over the existing playtest. Keep the app installed to retain its local data. [ZIP](../Crownvale-29.0-Android.zip) contains the same APK. [SHA-256](checksums290.txt).

## What changed since the [World audit](World-audit-26-vs-28.1.md)

At 360 x 740 with chapter 10 open, selecting a pin in 28.1 added another choice above the next episode. That pushed the Sagas footer below the screen. The restored first view matches the 26 action sequence in both entry states.

| Extra scroll on Sagas | 26 | 28.1 | 29 |
|---|---:|---:|---:|
| From the bare map | 0 px | 91 px | 0 px |
| From Briarwood | 0 px | 143 px | 0 px |

[Side by side](evidence/29.0/menus1.jpg) and [action table](evidence/29.0/screens.csv). The lowest row in the image shows both entry states. Columns read 26, 28.1, 29 from left to right. Blank cells in the last sheet mean the route was added after 26.

| Player action | Change and tradeoff | Code |
|---|---|---|
| Open [Sagas](evidence/29.0/menus2.jpg) | One next episode. Choose a short mission or full trip inside its brief. Either credits the same episode once. Selected-pin offers sit under Contracts. An extra tap reaches the short route. Some briefs still scroll. | web/sagas.js:861-896,909-917,942-992 |
| Open [Tales](evidence/29.0/menus1.jpg) | Side quests and investigations lead again. Five newer missions remain under Briarwood stories at the bottom. Kit at Hearth Inn, Nell at the village inn and the lamplighter at The Brindle Inn have distinct labels. | web/legends.js:16-21, web/quests4.js:105-117, web/valley280.js:60-63, web/field229.js:18-19 |
| Resume [The empty bed](evidence/29.0/menus4.jpg) | Six clues remain checked. Rescue counts phases out of five. The wagon shows the current move within its own three moves. The Journal, map and case show the current location. | web/quests4.js:100-119, web/map175.js:134,183-185,265, web/journal161.js:134-139, web/mystery270.js:4-18 |
| Choose [an oath or trial](evidence/29.0/menus3.jpg) | Four pledges first. Local challenges separates short levels, chapter-gated stars and paid pledges. Previously earned stars remain. The newer per-star objectives stay available. | web/progress.js:80-109,153-165, web/map270.js:75-100 |
| Choose [companions](evidence/29.0/menus2.jpg) | Two offline seats remain visible. Deployed companions provide the listed total. Recruit previews say when their benefits apply. Campfire identifies personal stories. | web/companions270.js:47-70, web/bonds13.js:156,224, web/legend219.js:44,64,97 |
| Leave [a map window](evidence/29.0/native.jpg) | Back returns one level on the tested paths. X restores the map selection, filter and camera. City exits World. Android redraws the chart under the first child after leaving the inn. | web/domain-ui.js:273-308, web/game.js:44-86, web/atlas.js:564-648 |
| Check [rewards](evidence/29.0/menus3.jpg) | The ledger remains available. The pledge preview separates clear rewards and the conditional bonus. The Smithy recipe includes timber and stone. The Saga brief shows optional final-room rewards where applicable. | web/town.js:587-594, web/progress.js:160-165, web/wayfinder11.js:89, web/sagas.js:948-992 |

## Visual scope and exceptions

- [Map and destination sheet](evidence/29.0/menus0.jpg). The strict 26 comparator **fails pixel and label identity on 48/48 pairs**. All 48 retained the same ordered button IDs, disabled states, layer, zoom, offsets, selection, filter and tracked quest. [Strict output](evidence/29.0/comparison.csv) and [individual differences](evidence/29.0/deltas.csv).
- The only changed map button texts in those pairs were Saga party to Companions (48) and the lamplighter entry (12). Footer widths changed. At chapter 10 the old two-line label used about 7 extra pixels at 320 and 9 at 412. The shorter footer shifts markers vertically on those screens. See web/atlas.js:40, web/atlas.css:127-130 and web/field229.js:18-19.
- The additional strict outside-rectangle check in tools/atlas-deltas290.py also reports differences in 16 pairs. The bounds include footer badge shadows, shifted maps and some icon/zoom raster differences. Keep both strict checks as diagnostics. They do not pass on the untouched 26 baseline.
- To isolate the label effect I gave a disposable reference copy just the Companions string and footer sizing rules. [34/48 matched](evidence/29.0/label-control.csv). I added the matching inn caption and accessible label to that control and repeated the remaining 14 scenes, including two zoom captures. [14/14 matched](evidence/29.0/inn-control.csv). These controls isolate causes and do not count as original-build parity.
- The refreshed map behind windows replaces the old frozen town or interior. The price of keeping later missions is an extra row in Tales and Oaths and more detail inside some briefs. A complete rollback would lose access to the alternative routes. A familiar menu alone cannot establish long-term mission variety.

## Verification

- **Android API 36, 1080 x 2400.** Two independent disposable saves. I used Android taps, Back and screen captures in the original builds, installed 29.0 with `adb install -r Crownvale.apk`, then inspected the upgraded saves. [Install log](evidence/29.0/upgrades.txt) and [device comparisons](evidence/29.0/native.jpg). Code 51 retained its solved Kit case and 82 timber. Code 54 retained six clues and Cart road at wagon move 1/3. Both returned with four idle workers. I also checked the inn, Sagas, the companions window, ledger, Oaths, challenge levels and Witnesses. Back from Witnesses returned to Tales. Additional emulator taps changed the worker count on the 26 profile after the first capture.
- **Save fixtures.** Four old-build exports loaded with readKingdom in 29.0. Each version supplied a running second-star trial and a separate case save with a deployed ally and an already-paid reward. Checks included trial rules, HP, room, medals, writs, bond, seats, case credit, original final choice and the newer unfinished rescue.
- **Regression suite.** `node tools/check91.cjs` from the staged first APK ran 307 unique entries. [305 passed](evidence/29.0/run91.csv). The two failures caught a missing ore cue and a missing seal requirement. Restored both before rebuilding. The corrected APK passed the [10 focused checks](evidence/29.0/retry91.csv) and [8 related checks](evidence/29.0/related.csv). All 307 now have a passing result across the two builds. Only map270.js, regional270.css, sagas.js and the generated sw.js changed in web between candidates. Logs in this folder append .txt to each CSV log name.
- **Touch coverage.** tests/navigation290.cjs checks 11 parent-child paths from each map entry state, nested witnesses, the inn and four footer sizes. tests/tales290.cjs reloads mid-rescue. tests/challenges290.cjs exercises four kept and four broken oaths, optional final-room deltas, independent star and short-level completion and Smithy cost. tests/campaign290.cjs checks both starts, resume, single credit, the [seal state](evidence/29.0/campaign-seal.png) and empty, one and two seats.
- **Cold start.** The first capture was obscured by Android's fullscreen introduction. I dismissed it, assigned a worker to match the original reference and ran `./android/startup-test.ps1 -Serial emulator-5598 -Count 5 -Evidence qa/evidence/29.0/startup.txt` on the isolated CV251 preset. [Work visible, zero new ANRs](evidence/29.0/startup.txt).
- **Build.** `node tools/pack.cjs`, `node ios/prepare.cjs`, `./android/build.ps1`, `./android/test.ps1`, `./android/bundle.ps1 -CheckUniversal` and `./tools/stage-apk.ps1 -Destination ../tmp/rc2` succeeded. 298 matching APK assets, identical rebuilt standalone HTML, code 55, target API 36, no permissions. APK certificate SHA-256 6fe2baf6b1243724cad22d113263cc520c60375fce3d44375751fdbe37f6d4f8. The AAB is unsigned. No signing keys in this release.

## Reproduction

With Playwright, Chrome, Pillow and the old APK assets extracted to the paths below, run from the repository root. The last two commands deliberately surface the strict differences documented above. The historical comparator names the second build 281 even when the supplied candidate is 29.0.

```powershell
node tools/compare-world290.cjs ../tmp/26.0/assets ../tmp/28.1/assets ../tmp/rc2/web ../tmp/screens
$env:ATLAS_ACTIONS='1'
node tools/compare-atlas281.cjs ../tmp/26.0/assets ../tmp/rc2/web ../tmp/details
python tools/atlas-deltas290.py ../tmp/details
```

The 84 browser captures use constructed chapter 10 states and direct panel actions. They supplement device use and touch tests. No physical phone, personal save, iOS device build, new-player usability study, every quest permutation or 200-hour playthrough was verified.
