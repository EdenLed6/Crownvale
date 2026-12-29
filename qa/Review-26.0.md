# Crownvale 26.0 | What do I do next?

[Android APK](../Crownvale-26.0.apk) · [ZIP](../Crownvale-26.0-Android.zip) · [Checksums](checksums260.txt) · [Test matrix](checks260.csv)

Install over the existing signed playtest. Keep app data. The game stays offline. No new currency, timer, tutorial or save migration was introduced.

## Reading the game

| Question | What to look for |
| --- | --- |
| What am I doing now? | The [city ribbon](evidence/26.0/home1.png) gives an action and location. [Journal](evidence/26.0/journal1.png) adds the reward, progress and a separate campaign. Track changes the primary goal. Pin keeps a secondary goal in view. |
| Where is it? | Open World. The [gold location](evidence/26.0/map1.png) names the quest and progress. [Quests](evidence/26.0/mapbook.png) puts the tracked row first. City work marks [Crownvale](evidence/26.0/buildingMap.png). |
| Which trip counts? | The [tracked hunt](evidence/26.0/wolf-sheet.png) has its own departure button. The regular dungeon at the same destination remains available. Previewing another activity keeps the tracked quest. Read the travel time, risk and reward before leaving. |
| Which building? | Open [Kingdom](evidence/26.0/kingdom.png). Search for a name, worker, product or service. A missing [Academy](evidence/26.0/research.png) points to its Build category. |
| What needs attention? | Pick **All uses > To do** for [actionable sites](evidence/26.0/tasks.png). A building shows the [actual output, timer, crew, upgrade change and blockers](evidence/26.0/mill.png). Back restores the previous filter. |

## Review and corrections

1. A city objective looked generic on the map and the regular dungeon competed with the special hunt. A shared goal now supplies [action, location, progress and reward](../web/journal161.js#L115-L149). The [map](../web/map175.js#L80-L163) distinguishes a preview from a tracked destination. [Departure choices](../web/map175.js#L298) keep their actual trip types. The Journal gives clues without resolving puzzles.
2. The old directory hid search below nine buildings. [Intent search and filters](../web/city250.js#L104) include plans that are missing from town. [Building detail](../web/hall.js#L63-L87) separates repeat production from permanent benefits. A keepsake objective used to compete with an upgrade hint. [Site targeting](../web/city250.js#L76-L96) checks the live quest.
3. [City touch targets](../web/game.js#L182-L221) now survive an idle clock tick. Staffing markers yield to existing pickups, crews and overlays. This is a limited set of cues to avoid covering the city. The directory provides the full list.
4. The first packaged run had [two failures](evidence/26.0/a.csv) on the starter screen word limit. Shortened labels and avoided counting hidden menu options as body text. Both original tests passed on the rebuilt package, including [36 layouts](evidence/26.0/hall.txt) and [district and restore checks](evidence/26.0/kingdom.txt). A separate multi-quest review found the Journal using a single-step count where the map used total chapter goals. Both now use [the same progress](../web/jobs41.js#L167-L174).

## Manual Android playthrough

On the API 36 emulator, [Wren](evidence/26.0/before.png) and [The Empty Bed](evidence/26.0/oldtracked.png) were saved on 25.1. Installed the [verified update](evidence/26.0/installed.txt) with `adb -s emulator-5596 install -r Crownvale-26.0.apk`. [Startup](evidence/26.0/startup.txt) included 24 early taps and a fresh Work tap. The [worker](evidence/26.0/wren.png) and [active investigation](evidence/26.0/journal.png) survived.

- Opened the [gold marker](evidence/26.0/map.png) and inspected the [inn](evidence/26.0/inn.png). [One clue](evidence/26.0/clue.png) updated World, the city and Journal to 1/6. All three screenshots are linked above.
- Searched for research, used the purpose filter, collected [three food](evidence/26.0/collected.png), then verified the [filtered list](evidence/26.0/tasksBack.png) dropped the empty Windmill.
- [Track campaign](evidence/26.0/campaign26.png) kept the side quest at 1/6. [Placed a Sawmill](evidence/26.0/plan.png), tapped its [city clock](evidence/26.0/placedCity.png) and staffed it. The estimate fell from [ten minutes](evidence/26.0/project.png) to [four](evidence/26.0/crew.png). [World](evidence/26.0/buildingBook.png) showed the active job and retained the investigation.
- Force-stopped the test app and [returned to a finished Sawmill](evidence/26.0/returned.png). [Claimed the chapter](evidence/26.0/claim.png) for [45 XP and supplies](evidence/26.0/reward.png). The [city](evidence/26.0/chapter2.png) and [gold destination](evidence/26.0/target.png) agreed on the Pack Leader. [Briarwood](evidence/26.0/departure.png) offered the campaign dungeon separately from the inn. Travel showed [time and danger](evidence/26.0/journey.png) and [progress on the road](evidence/26.0/road.png). The [field HUD](evidence/26.0/arrive.png) showed both the overall objective and the next action.

## Final checks

- [Build and package checks](evidence/26.0/package.txt) confirmed the previous signer, 285 matching assets, an identical standalone rebuild and a ZIP containing the signed APK. The Android bundle is unsigned. Shared iOS files were regenerated, without a native Apple build.
- [Final run B](evidence/26.0/b.csv) passed all 290 entries against files extracted from the final APK. No results were carried forward. [Offline Sawmill and hunt](evidence/26.0/timed.txt) and [fieldwork and restore](evidence/26.0/fieldwork.txt) also passed.
- [Rendering benchmark](evidence/26.0/bench.txt) reported 95th percentile frame intervals of 28.7 ms in town, 36.3 in the capital, 28.8 in forest, 29.9 in the dungeon and 43.3 in saver mode on Chrome SwiftShader. The separate [108-building check](evidence/26.0/capital.txt) sampled 300 intervals with three over 50 ms. These numbers describe the test host only.
- No crash-buffer match or app ANR appeared during the Android run. [Narrow Journal](evidence/26.0/wolf320.png), [landscape Journal](evidence/26.0/wolf640.png), [small map](evidence/26.0/inn-320.png) and [narrow building results](evidence/26.0/sites26-ore320.png) are examples from browser tests.
- Open validation remains for physical devices and uncoached players. The three-second recognition and two-tap discovery goals need measured user sessions. No claim of 200 hours of unique play. An off-screen or crowded building may have no floating prompt. Use the directory for the full list.

## Reproduce

From the repository root with the existing Android build environment and Playwright dependencies, run the following commands. Choose a new directory for staging. Use the CV251 disposable emulator with a 25.1 save in the city for the upgrade test.

```powershell
node tools/pack.cjs
node ios/prepare.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
./tools/stage-apk.ps1 -Destination ../test260
adb -s emulator-5596 install -r Crownvale-26.0.apk
./android/startup-test.ps1 -Serial emulator-5596 -Count 24 -Evidence startup.txt
Push-Location ../test260
node tools/check91.cjs
node tests/mobile.cjs --timed-opening
node tools/fieldwork17.cjs
node tests/performance.cjs --benchmark
node tools/capital250.cjs
Pop-Location
node tools/audit260.cjs
```
