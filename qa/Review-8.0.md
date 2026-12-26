# Crownvale 8.0 | Android private build 25

Install [the signed test APK](../Crownvale-8.0.apk) over the existing game. The [Android ZIP](../Crownvale-8.0-Android.zip) contains the same APK. Make a backup using Settings > Save transfer & recovery before updating. Do not uninstall.

## What to try

| In the game | Change | Evidence |
| --- | --- | --- |
| Upgrades > Paths | Level four paths to rank 12. Equip one seal for construction refunds, shipment prices, faster mounted travel or maximum health. A restock requires a build, upgrade or successful journey. | [Marks and checks](../web/paths8.js#L13), [phone](android80-shipped-s.png), [riding](../web/travel.js#L18) |
| Upgrades > Wards | Outer districts favor local trades. A matching specialty adds one unit of yield. The buildings list displays batch production. | [Yields](../web/wards7.js#L27), [buildings](phone8-sites.png) |
| Quests | Ten illustrated chapter scenes. The first river verdict opens Private letters. Follow 18 linked letters with two branches each. Guides and trust affect play outside the journal. | [Artwork](../web/illuminations8.js#L3), [letter tests](bonds8.md) |
| Frontiers > Plan | Choose infiltration, rescue, survival or siege. Revisit with an ally. Combat guard responds to repeated attacks. | [Contract QA](missions8.md), [phone](android80-duties-s.png) |
| Highkeep > Charters > Border council > Sea | Change sea routes, support an heir, survey a shore or cede a port. The new assembly follows six laws. | [Political QA](politics8.md), [sea chart](politics8-vote.png) |
| Sound and Settings | New original 50-second festival theme for a ranked active seal. Optional local diary with 48 entries and no daily deadline. | [Music selection](../web/audio.js#L104), [diary](../web/paths8.js#L88), [study](../docs/Design-8.0.md) |

## Review rounds

1. Unit and interaction review. Reproduced an editor exploit. Undo gave back costs without removing marks, new cargo or insight. [Snapshot](../web/town.js#L5) and [undo, redo and discard test](../tests/paths8.cjs#L15). Separate reviews found immediate port recapture, stale terms after annexation, a missing dock symbol and clipped letter controls. See the three subsystem reviews above.
2. Integration. The first package was rejected because a map asset changed during assembly. The first completed suite found four failures. The new track was missing from the exact duration fixture, the upgrade panel exceeded its word budget, hidden Paths controls had layout boxes and the 320px research screen clipped its actions. Added the exact track, compacted output, hid collapsed sections and reclaimed header space. No assertions removed. [First index](candidate80.csv) and [24 focused passes](retry80.csv).
3. Manual Android. Tested offline on the API 36 emulator with software graphics. Used adb install -r, shell input tap, swipe, screencap, force-stop and am start -W. [7.0](android80-before-s.png) and [upgrade](android80-after-s.png) retained level 5, chapter 3 at 2/3, town and inventory. [Shipped](android80-shipped-s.png) 20 timber for 9 gold, force-stopped and [restored](android80-restored-s.png) 19 timber and 83 gold. Opened Frontiers, rode to [Alderfall](android80-ride-s.png), began Rescue and moved with the stick.
4. Save regression. The rescue distance [before](android80-walk-s.png) was 55 m. After an in-place install it rolled back to [61 m](android80-final-plan-s.png). The field autosave clock stops while paused. Added an immediate [Plan checkpoint](../web/battle5.js#L210) and [exact coordinate regression](../tests/missions8.cjs#L125). Walked again. [53 m before](android80-checkpoint-s.png), [53 m after replacement](android80-checkpoint-restored-s.png) and [53 m after Home and resume](android80-interrupt-s.png). No matching crash buffer lines. [Installed hash](installed80.log).

## Reproduction

Use PowerShell 7 with the existing Node, Playwright and Android SDK setup. The parallel runner writes its index into the staged folder. Use a unique destination each run.

```powershell
. ./tools/node.ps1
$exe=Find-CrownvaleNode
$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
& $exe tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
$dir=Join-Path $env:TEMP ([guid]::NewGuid().ToString())
./tools/stage-apk.ps1 -Destination $dir
Push-Location $dir
& $exe tools/check8.cjs
& $exe tests/linked-year7.cjs --combined8
& $exe tests/performance.cjs --benchmark
Pop-Location
& $exe store/capture8.cjs
$env:PYTHONPATH="$env:LOCALAPPDATA\Temp\crownvale-ios-check-43"
py -3.12 ios/validate.py
```

[Smoke](smoke80.log), [signed build](build80-gold.log), [bundle](bundle80.log), [source parity and syntax](syntax80.log), [archive](zip80.log), [iOS static validation](ios80.log) and [eight store captures](store80.log). SDK 26 minimum and target 36. No requested permissions. The Android compiler still reports deprecated API use. The production bundle is unsigned.

## Repetition and limits

[Combined test](combined80.log) added shipments, path changes and all letters to three simulated 365-victory campaigns. It uses large starting inventories, synthetic combat wins, simulated exploration and puzzle solvers. Each history processed 122 shipments and all 18 letters. The last 100 victories contained 9/9/14 territorial patterns versus 3/6/4 in [7.0](../docs/Design-7.0.md#L18). This comparison concerns territory alone. Fewer changes may suit a player who wants stability.

The map still uses 15 ports and 20 existing frontier regions. The new rules, six letter puzzle families and four mission types repeat. This release adds one theme and selected UI improvements. A full replacement score, every-screen redesign, exhaustive personal audit of historical source and extended physical handset testing remain open. The emulator had audio output disabled. Browser signal tests cannot establish phone speaker quality, heat, battery use, TalkBack usability or the absence of mounted rendering artifacts on other GPUs. The [human diary](Playtest-8.0.csv) starts empty. No 320-hour entertainment claim is supported.

See the [release checklist](../docs/RELEASE.md) for publisher identity, production credentials, privacy contact, physical phones, closed testing, review and native Apple requirements. No submission, account changes or public release.

## Final verification

All 165 distinct scripts listed in verify.ps1 passed on the final extracted APK and regenerated standalone. The [final index](checks80.csv) names the log for each test. [Offline mobile campaign](run80-0.log) finished all ten chapters, persisted victory and performed 28 dodge taps in 266.5 seconds under acceleration. [Other logs](run80-1.log), [sea](run80-2.log), [investigations](run80-3.log), [contracts](run80-4.log). All 138 assets matched. The APK and the installed package had SHA-256 97D1652DFDF66ED2FFC950B486636CB1769A0AB5AD632CF9870FA737C8089B80.

| SwiftShader P95 frame time | 7.0 ms | 8.0 ms |
| --- | ---: | ---: |
| Town | 24.2 | 24.9 |
| Capital | 22.0 | 22.1 |
| Forest | 27.2 | 26.4 |
| Dungeon | 22.0 | 21.8 |
| Battery saver | 29.3 | 28.9 |

[7.0 benchmark](benchmark70.log) and [8.0 benchmark](benchmark80.log). The emulator and other suite processes were stopped for the benchmark. All five scenes showed zero tracked GPU resource growth. The town sample was 0.7 ms slower. A single software renderer comparison cannot establish device frame pacing or sustained performance. [Emulator memory](android80-memory.log) is a point measurement of the app process and excludes a separate WebView renderer.

Three parallel development agents contributed alongside the integration lead. Four review rounds and two full suite runs included failed assertions, focused repairs and the final clean run.
