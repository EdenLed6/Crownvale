# Crownvale 2.8 | Private Android test

**Hold public release and the 320-hour claim.** The game ran through a 320-hour simulation, including the final story choice. Fighting and walking through all first clears took about 21 hours with this driver. Almost 299 simulated hours were repeated contracts. Someone learning the game, designing a city and solving puzzles will take a different path. There is no human retention result.

## What changed for a player

- In Frontier, an unfinished contract can be settled in its dungeon or on the [outdoor route](../web/sagas.js#L408). The first success settles one order, one vote and one payment. A retreat keeps the order open. [Test](../tests/routes28.cjs) and [route choice](fieldplay28b-choice4.png).
- An oath opens [Watchfires](../web/sagas.js#L776) on that province's page in Frontier. Visit an earlier province through Atlas. A decision changes the circumstances and the sequence of objectives. There are [four follow-ups per province](../web/sagas.js#L232), with three stages each. An old save needs a completed contract in the corresponding faction. Each [permanent bonus](../web/hero.js#L124) can be earned once. The challenges change starting health, final guards, locks or damage. [List](watch28.png) and [mission](watch28-brief.png).
- [Highkeep bells](../web/sagas.js#L632) tie twelve milestones to the story, civic projects and building ranks. They cost 65,000 gold in total and improve vision, stamina recovery, crossing recovery and tonics. [Gear awards](../web/hero.js#L147) prefer missing patterns in the active tier. Previously a repeating drop sequence left gaps. [Earlier failure](drops28-red.log).
- [Survey guidance](../web/sagas.js#L512) now groups side branches. On [1,000 identical routes](../tests/survey28.cjs), repeated crossings fell from 15,023 to 5,659. Total crossings fell to 18,231. The longest directed route fell from 82 to 36. [Baseline](survey28-red.log). The field display follows the current objective and gate state. [HUD test](../tests/hud28.cjs).
- After changing guidance, the [combat regression](verify28-final.log) caught a death in Frostmere contract 19. Spikes repeatedly struck the default melee position. [First adjustment](hazards28-overlap.log) overlapped loot. [Final placement](../web/sagas.js#L596) cleared the central approach and guard or loot footprints in 1,202 sampled encounters. The trigger and damage checks remain in [the regression](../tests/hazards28.cjs).
- The [large treasury](session28-red.log) overflowed the resource strip and the Build panel on small screens. [Compact labels](../web/game.js#L29) truncate down, with exact amounts in accessible names. The last balance run revealed [two extra pixels of overflow](linked28.log) in landscape. The [retest](session28-landscape.log) passed at 320, 390, 568 and 844 pixels. [City](session28-city320.png), [Build](session28-build320.png) and [landscape](session28-city568.png).

## What 320 hours measured

[Checkpoint data](endurance28.json) and [complete log](endurance28.log). A browser run earned the [chapter ten save](opening28-chapter10-save.json). The [driver](../tests/progress28.cjs#L104) continued with 50 ms steps, actual movement, timed attacks, dodges, occasional missed warnings, healing, retries, purchases, crafting, research and city upgrades. Missed warnings are seeded and become less likely on retries. It knows the map, supplies puzzle solutions and omits reading, planning and UI time. It did not run a 320-hour device session or advance the real playtime counter by 320 hours.

| Checkpoint | Cumulative movement and combat | First clears | Repeated wins |
|---|---:|---:|---:|
| Story ending | 17.69 h | 672 | 0 |
| All standard orders | 18.58 h | 768 | 0 |
| All Watchfires on this path | 21.05 h | 816 | 0 |
| Endurance limit | 320.00 h | 816 | 48,364 |

- The main route took 13.53 combat hours and 4.16 walking hours. It used 283 tonics and survived 118 losses through retries. The kingdom reached Highkeep 12 with 404 building upgrades, 120 studies, 150 gear patterns and 12 bells. No scheduled rewards or inactivity requirements were added.
- The endurance checkpoint held level 328, 49,180 victories, 183 defeats and 141 successful serialization round trips. Travel would add 36.96 hours across the entire run. It is excluded from the measured total. The [late save](endurance28-save.json) loaded through Settings in offline Chrome.
- A [second model](field28-final.log) chose 384 outdoor contracts across 20 maps and 100 map and risk combinations plus 670 dungeon stages. It checks rewards and solvability with outcomes supplied. It is excluded from playtime.
- The model repeats faster at high levels. The economy ends with over 12 million gold. Increasing health or prices would stretch the same activities. The remaining design risk is a shortage of meaningful decisions after the city and collection are complete. The [earlier pacing study](progress28.md) records the assumptions behind alternative estimates.

## Performance and sound

- [Rendering study](perf28.md). In comparable software-rendered samples, median synchronous Frontier map construction fell from 30.3 to 18.8 ms, town from 36.1 to 25.4 ms. These are CPU submission times. The 180-cycle stress test recorded stable geometry and texture counts after warm-up. Post-GC heap increased from 6.29 to 7.66 MB. These results leave sustained device heat, memory pressure and battery use open.
- [Sound study](audio28.md). Independent loading of music and ambience, corrected scene selection, loop joins and interrupted resume were exercised with the existing audio. The first [rapid interruption probe](interrupt28.log) raced a browser state-change event. The [revised test](../tests/interrupt28.cjs) waits on actual audio operations and passed 50 pause-resume-pause sequences. Browser signal checks cannot detect speaker distortion, headphone routing failures or listener boredom.
- [Offline touch sessions](Touch-2.8.md) separate the opening, extended play, simulated checkpoints and outdoor play. Software rendering and parallel workloads make these diagnostic samples. A human did not perform these browser runs.

## Human and device release gates

The [offline diary](Playtest-2.8.html) is optional and separate from the game. Export a JSON backup before clearing browser storage. The [diary test](diary28.log) checks that checkpoint sessions cannot inflate the first campaign total. No real player records are included.

1. Follow a first-time save through ordinary 45 to 60 minute sessions. Keep voluntary returns distinct from scheduled testing. Record early quits, repeated chores and reasons to return, including after the final oath. Review the first week, then 20, 80, 160 and 320 active hours. Check for declining enjoyment and fewer unprompted returns. Do not convert a completion count into a claim about fun.
2. Independently sample midgame and endgame saves. Compare city, outdoor, dungeon and puzzle fatigue. Validate that players can find Watchfires, interpret a hazard and choose an upgrade without instructions.
3. Use physical phones covering slow and modern GPUs. Verify two-thumb movement and combat, active play under thermal load, low free space, interruption by calls, speakers, wired or Bluetooth changes, and clean return to audio after a lock. Keep a save export. Never fill a player's personal phone or delete the installed app to run a test.
4. Check production signing, storefront declarations and release gates in [the release file](../docs/RELEASE.md). No public upload.


## Manual Android play

I used screenshots to select ADB gestures and controls in the installed game on the API 36 Crownvale36 emulator. It used SwiftShader with audio output disabled. The emulator save was a QA save. I made no changes to a player's handset.

1. [Existing 2.7 city](android28-baseline.png) to [2.8 city](android28-city.png) in airplane mode. Level 3 and chapter 2 survived with 45 wood, 55 stone, 60 food and 50 coins. [Audio before](android28-sound-before.png) and [after](android28-sound.png) both showed 54/48/55. Changed Effects to 83, muted, pressed Home and reopened. [Mute persisted](android28-muted.png). Restored [54/48/55](android28-enabled.png).
2. The [Frontier gate](android28-sagas.png) required chapter 2. I walked toward Briarwood, interrupted the journey and [rotated to landscape](android28-turn.png). Resumed and returned to portrait. Moved with the [joystick](android28-move.png), gathered food and used Android Back. I force-stopped the app. The [map before](android28-map.png) and [reopened map](android28-cold.png) show the same room, five food, two XP and two tonics.
3. I fought two enemies, [failed the lock roll](android28-lock.png), took three coins, [collected the brass key](android28-key.png) and spent both tonics. I lost at the [final encounter](android28-finale.png). [Back in town](android28-return.png), the objective was still open. On the next ride, I used [Battery Saver and combat assist](android28-assist.png), read tracks, took Ward and used Strike and Dodge. [Victory at 21 HP](android28-retryEnd.png), [reward](android28-victory.png), [claim](android28-claim.png) and [chapter 3](android28-ch3.png). The two attempts had different rooms and tactics. They cannot isolate the effect of assist.
4. World > Sagas > Contracts > [Foxfire](android28-foxfire.png) > Outdoors > [Alderfall](android28-field.png). I moved onto the [bridge](android28-bridge.png), used [Listen](android28-listen.png), traveled north and opened the map. [Before a force-stop](android28-forest-map.png) and [after restart](android28-recover.png), exploration was 7% with 0/3 targets, the same marker and no false completion. Browser play separately [completed four outdoor contracts](field28-play.log). The [filtered log](android28-errors.log) had no matching uncaught, fatal, ANR or console error signatures. Android reported a Three.js deprecation warning. The Java compile reported deprecated API use.

| Android gfxinfo | Frames | p50 / p95 ms | Marked janky |
|---|---:|---:|---:|
| [High, settings through first dungeon](android28-journey-gfx.log) | 1,821 | 38 / 53 | 40.64% |
| [Saver, second ride through victory](android28-saver-final.log) | 2,102 | 18 / 97 | 48.33% |
| [Saver, field trip sample](android28-forest-gfx.log) | 731 | 20 / 48 | 71.68% |

These are Android UI frame statistics on the emulator, not WebGL FPS. The scenes, input sequences and durations differ. The high jank rate is unresolved. A lower median under Saver came with a worse tail in the longer sample. App-process PSS was [100,902 KB in town](android28-city-memory.log), [108,978 KB on the first trip](android28-journey-memory.log) and [119,657 KB on the second](android28-saver-memory.log). These omit separate renderer costs.

## Real-time session scope

- The [opening](opening28.log) cleared ten chapters in about 304 seconds with scripted inputs, then continued through 640 seconds. The [45 min 21 s follow-up](firstSaga28.log) used its chapter ten export. It completed 47 expeditions across 73 stages with 727 door crossings, 21 upgrades, 662 dodges and seven matched reloads. It ended at level 16, still in the first province. It began before the final survey, Watchfires and hazard changes.
- A [16 min 6 s late run](lateSaga28.log) used a province 12 model checkpoint and played seven Watchfires through the UI. A [16 min 14 s Thornwild run](thorn28.log) used a province 8 checkpoint and cleared ten missions. The late run started before the trap adjustment. Thornwild used the revised traps. The final [treasury test](session28-landscape.log) and [outdoor run](field28-play.log) used the final web assets. Sessions ran in parallel. No combined duration is claimed.
- Over 103,291 measured first-province gameplay frame gaps, seven were above 100 ms. Thornwild had 155 such gaps over 39,471 intervals. Both had a median window p95 of 24 ms. The early session had signal at all 297,279 master-analyser polls during dungeon gameplay. Long-run browser heap peaks and Android jank justify further profiling.
- Full script [log](verify28.log) includes 91 registered tests and packing, Android validation, signing checks, alignment, DEX, 57 matching assets and universal bundle verification. [Earlier mixed-source build](verification28.log) failed its CSS consistency check during editing. The [next pass](verify28-final.log) failed the combat check. Those APKs are excluded. [Final code inventory](Audit-2.8.md) records 1,507/1,507 first-party JS function bodies and 11,801/11,801 statement starts observed across matching-source V8 traces, including [extra negative cases](edges28.log). This is not branch coverage or a fresh manual review of every source line.
- [Installed version and digest](install28-final.log) match the [manifest](../android/AndroidManifest.xml#L3). Signed private test APK, version 2.8 (13), SHA-256 `123105FE82BAC5427125C319EB68A1A12E0A8C8380A70F02C409EF1F0E6AC156`. The unsigned AAB is for staging only. Three agents worked in one parallel round on audio, rendering and progression.

## Reproduction

Run in PowerShell from the project root with the configured Node, Chrome and Android toolchain. The first saga and late runs below describe the original launch commands. Replaying them on final assets may change outcomes. Endurance and full mobile tests require their own runtime. Keep prior logs separate when reproducing.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
$env:CROWNVALE_AUDIT='28'
$env:NODE_OPTIONS='--require=./tools/coverage27.cjs'
./verify.ps1
node tests/edges28.cjs
node tests/diary28.cjs
$env:CROWNVALE_RUN='opening28'
node tests/mobile.cjs --realtime --ten-minutes
node tests/progress28.cjs --continue --fallible --bells --endurance
node tests/progress28.cjs --field
node tests/session28.cjs
node tests/journey28.cjs qa/opening28-chapter10-save.json firstSaga28 2700
node tests/journey28.cjs qa/province28-12-save.json lateSaga28 900 --watch
node tests/journey28.cjs qa/province28-8-save.json thorn28 900
$env:CROWNVALE_RUN='field28-play'
node tests/fieldplay28.cjs
node tools/report28.cjs
node --expose-internals tools/audit27.cjs
adb -s emulator-5584 install -r .\release\android\Crownvale.apk
./tools/package.ps1
```

