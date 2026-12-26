# Crownvale 2.7 | Android QA

**Ready for private testing.** Install the signed APK over 2.6 without uninstalling. Keep an export via Settings > Save transfer & recovery before changing devices. The [manifest](../android/AndroidManifest.xml#L3) specifies version code 12, minimum API 26 and target 36. The existing test signing identity was retained. The unsigned bundle is for staging. Hold public release pending device and endurance tests.

**Installed SHA-256** `91010E9A6C92FA21FF4CBC97B1A4CB243C442FB3D0A223244A0B5E18BDFCB3BF` matches the [installed base APK](install27-final.log) and local file. Three builds were installed in sequence with airplane mode enabled.

## Original audit closure

I reviewed the 12,544 first-party game source lines, including the Android host, independently of the execution counts. [Reading notes and scope](Manual-2.7.md) and [file inventory](Audit-2.7.md). Three agents worked in one parallel round on additional city, world and combat checks.

The [2.6 gap list](Unobserved-2.6.md) now has [670 traceable rows](Retest-2.7.md), including the replacement for the obsolete Build handler. V8 traces matched current source hashes for 1,476 of 1,476 JavaScript functions and 11,568 of 11,568 parsed statement starts. Hits measure execution at a position. Branches, input combinations and accessibility through ordinary play require separate checks. Legacy and error states include direct calls, forced conditions and a service worker harness. Native code and CSS are outside these counts.

## Defects and regression evidence

| Reproduction | Correction and proof |
|---|---|
| A lost touch left the joystick running. Rotation continued a prior walk. | [Release lost input](../web/game.js#L498) and [cancel pending movement](../web/game.js#L599). [Before](pointer27-red.log), [after](retest27.log). |
| Back trapped old street and color modes. A stale Build action could open the editor on an expedition. | [Back](../web/game.js#L452), [Build guard](../web/game.js#L285), [failing cases](gestures27-red.log), [retest](retest27.log). |
| A failed native write damaged the backup history. After a temporary read error autosave could overwrite the existing city. | [Rollback](../web/archive.js#L61) and [autosave guard](../web/game.js#L4). [Failure](restore27-red.log), [retest](controls27.log). If storage is unreadable the warning means progress is temporary. Reopen after restoring storage or explicitly import a good save. |
| A gate gave a trade bonus for an impossible sideways turn. | [Shared road rules](../web/civic.js#L95) and [trade traversal](../web/realm.js#L132). [City evidence](city27.md). |
| A protected slam could miss its counter window. Two Drift tile seeds started solved. | [Impact timing](../web/hunt.js#L141), [recovery](../web/hero.js#L276), [legal reshuffle](../web/vaults.js#L22), [old board migration](../web/archive.js#L9). [Combat and puzzle cases](hero27.md). |
| Incomplete encounters crashed on choice or arrival. A damaged field could strand the player. | [Check dependencies](../web/sagas.js#L899), [handle old trips](../web/travel.js#L83) and [validate reachability](../web/expanse.js#L128). [World evidence](world27.md). |
| The Ninth Stone changed the meaning of the next tap. Checkmarks also shifted the grid. | [Fixed digit positions](../web/puzzles.js#L126) and [fixed sum height](../web/puzzles.css#L74). [Failure](keypad27-red.log), [pass](keypad27.log). |
| The Upgrades filter row jumped when the result list emptied. | [Anchor the card](../web/hall.css#L95). [Test](../tests/city27.cjs#L185) caught a 105.64 pixel jump at width 320. [Failure](filter27-red.log), [pass](filter27.log). |

## Manual play on Android

I chose taps and swipes from screenshots using ADB on an API 36 emulator. These were interactive sessions separate from the browser tests.

1. [First update](install27-candidate.log). Gloamwood retained 21% exploration, 113 HP and one of three lights [before](v27-preinstall.png) and [after](v27-upgrade.png). Used the [joystick](v27-walk.png), dodge, [scouting](v27-scout.png), [landscape movement](v27-land-move.png), [Call](v27-land-call.png) and [Back](v27-back.png). [31% and two lights](v27-progress.png) survived [Home, force-stop and restart](v27-relaunch.png). Returned to the city. [Road placement](v27-place.png) took one stone and used one tile. [Undo](v27-undo.png) restored 37 stone and nine tiles.
2. World > Tales > The Ninth Stone. Six taps after [reset](v27-reset.png) produced the [wrong board](v27-filled.png). After the [second update](install27-keypad.log), the [partly filled board](v27-final-board.png) survived. Replayed 1, 6, 5, 7, 4, 2 at the same positions after [reset](v27-final-reset.png). [All eight lines matched](v27-final-solved.png). Claimed [Moonstone](v27-final-moon.png). After restart [HP was 133](v27-final-stats.png), consistent with the [15 HP bonus and 5 HP level gain](../web/rules.js#L54). Then switching from [All](v27-final-upgrades.png) to [Ready](v27-final-ready.png) exposed the filter jump.
3. [Final update](install27-final.log). From [All](v27-rc-upgrades.png) used the same vertical position for [Ready](v27-rc-ready.png), Cost and [Locked](v27-rc-locked.png). Opened the [Windmill](v27-rc-windmill.png) and collected three food. [The balance changed from 57 to 60](v27-rc-collected.png) and [Back retained Locked](v27-rc-back.png). A cold restart preserved [60 food](v27-rc-relaunch.png) and [133 HP](v27-rc-stats.png). [Logcat snapshot](crash27.log) contained zero matches in 23,099 lines for the listed crash and recovery signatures.

## Reproduction and test results

From the project root with the local Node, Chrome, Playwright and Android tools available, the following commands reproduce the checks. The 80 scripts in [verify.ps1](../verify.ps1) ran in groups with exit checks. The last two UI fixes each received targeted reruns and a new Android build.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
$env:NODE_OPTIONS='--require=./tools/coverage27.cjs'
node tools/pack.cjs
node tests/city27.cjs
node tests/puzzles.cjs
node tests/mobile.cjs
./verify.ps1
node --expose-internals tools/audit27.cjs
node tools/misses27.cjs
adb -s emulator-5584 install -r .\release\android\Crownvale.apk
./tools/package.ps1
```

- [Mobile](group27-0.log), [first group](group27-1.log), [second group](group27-2.log), [40 supplemental checks](edges27.log). The combined script names match all 80 registered scripts. [11 keypad reruns](recheck27.log), [city regression](filter27.log) and [nine related reruns](recheck27-filter.log) passed. The [build log](verification27.log) for `./android/test.ps1`, `./android/build.ps1` and `./android/bundle.ps1 -CheckUniversal` shows v2 and v3 signature, launcher, alignment, DEX, 57 assets and universal bundle validation passed. Java reported deprecated API use.
- The offline ten-chapter replay used 38 dodge taps and persisted victory in 227.8 seconds with [accelerated travel](../tests/follow-road.cjs#L8). Other checks sampled 1,792 room views, 7,616 button positions, 960 entrances, 432 rank models, 1,000 field layouts across 20 regions, 10,000 expeditions and 10,000 puzzle boards. Geometry checks do not press every button.
- The saga simulation covered 672 first clears, 1,054 wings, 96 chapters and four endings. A separate economy run exercised 1,000 profiles. These assume successful encounters. A 320-hour target with 20% in town would require about 13.4 to 14.6 active minutes per stage in those profiles. Human pacing and enjoyment over that duration remain unmeasured.
- Software-rendered forest frame times were 26.7 ms median and 27.4 ms at p95. Browser checks covered audio signal, mute, scene changes, cache and resume. No physical handset, speaker check, personal player save or sustained thermal run was available. Prioritize real two-thumb combat, low storage, interruptions and long sessions before public release.

