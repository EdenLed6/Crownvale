# Crownvale 2.6 | Android QA

**Decision** - Signed private Android update, version code 11. Hold public launch for physical device testing. Install over the existing test app. Keep an export from Settings > Save transfer & recovery before switching devices. The Android build uses the existing test signing identity. The unsigned staging bundle is for validation only.

**Installed APK SHA-256** - `FB94A3ACE8868178DC12FE8E1BB08625298DC0CA6CCF68A6BA4CF0A5A7924B8F`. [Installed file and local file](install26-final.log). [Version and device requirements](../android/AndroidManifest.xml#L2).

## Reproductions and corrections

| Reproduction | Change and test evidence |
|---|---|
| The UI acknowledged a quarry and charged 26 wood, 8 stone and 8 food. After Home and force-stop, the previous seven buildings and pre-purchase balances returned twice. | Android now writes a private atomic checkpoint before confirming a save. A rejected write rolls back the primary browser slot. The old slot chain is retained for migration and recovery. [RealmActivity.java:43](../android/RealmActivity.java#L43), [bridge:179](../android/RealmActivity.java#L179), [archive.js:24-65](../web/archive.js#L24), [reset:263](../web/game.js#L263). [Failing test](durable26-red.log), [stale storage, failed reset and transfer tests](../tests/durable26.cjs#L12). |
| The player kept moving while graphics were missing. Real WebGL loss during a resize also threw in Three.js before the loss event was handled. | Guard the frame loop and redraw against a lost context, cancel held controls and restore the editor preview. [game.js:578-622](../web/game.js#L578). [Simulated event failure](control26-red.log), [real WebGL loss error](context26-red.log), [context loss and restore pass](context26-pass.log). |
| Crossing a doorway inherited the previous joystick touch. Holding Escape could dismiss consecutive layers. | Clear input on room entry and ignore repeated Escape. [guide.js:107](../web/guide.js#L107), [game.js:540](../web/game.js#L540), [input test](../tests/control26.cjs#L29). |
| A free plot at the camera center was ignored. The editor created thousands of fallback coordinates even with space available. Stationary forest markers repeatedly changed hidden state. | Try the camera location first and stop at the first valid fallback. Update visibility only on transitions. [game.js:132](../web/game.js#L132), [game.js:205](../web/game.js#L205). In the controlled sample, 27,099 extra large-array pushes and 130 attribute mutations across ten marker updates both fell to zero. [Before](render26-red.log), [after](final26.log). |
| Damage could land despite immunity at impact, exceed remaining HP, or be undone by a camp interaction after defeat. A successful roll could say the pick broke. | [hunt.js:123](../web/hunt.js#L123), [dungeon.js:117-135](../web/dungeon.js#L117), [legends.js:43](../web/legends.js#L43). [Before](combat26-red.log), [73 combat checks](combat26.md). |
| A campfire advertised +25 HP with two HP missing. The chapter 7 hint could refer to a nonexistent forge. Layout imports accepted duplicate cells and sites, land outside town or missing district ownership. | [wild.js:395](../web/wild.js#L395), [guide.js:15](../web/guide.js#L15), [archive.js:9](../web/archive.js#L9). [Field evidence](wild26.md), [invalid layout cases](town26-red.log), [city tests](town26.md). Three simulations now construct legal district layouts instead of scattering buildings outside the playable area. |
| Turning sound back on failed to retry a missing clip. | Retry unavailable buffers on an explicit toggle. [audio.js:53](../web/audio.js#L53), [game.js:256](../web/game.js#L256), [before](audio26-red.log), [network failure and recovery test](../tests/audio26.cjs#L1). |


## Manual Android sessions

I used ADB taps, swipes, rotation, Back, Home, force-stop and cold launch on the API 36 emulator in airplane mode. Screenshots are from that app. I used three APK candidates and one persistent emulator profile.

1. **Update and reproduce** - [2.5](v26-before.png) and [initial 2.6](v26-after.png) both showed level 2, chapter 2 and balances of 69, 57, 55 and 40. Panned to the town edge, rotated and bought a quarry, painted it and tried undo and redo. [Before shutdown](v26-purple.png), [rollback](v26-cold-build.png), [Done](v26-confirm.png), [second rollback](v26-confirm-cold.png). This build was rejected.
2. **Checkpoint candidate** - Repeated the quarry purchase. [Iris before](v26-restaged.png), [Iris restored](v26-resumed-quarry.png), [Juniper restored after another restart](v26-resumed-jade.png). Walked to [Briarwood](v26-endwalk.png), moved with the stick, rotated, dodged, checked [the room map](v26-track.png), used Android Back, crossed a door and gathered [four timber](v26-gathered.png). After force-stop the app showed [room 2 of 7](v26-resume.png) and restored [the collected state](v26-restored.png). [Return](v26-loot.png) increased timber from 43 to 47. Checked [save preview](v26-preview-save.png) and cancellation. The music slider went from [81](v26-settings.png) to [54 after restart](v26-persisted-mix.png).
3. **Final APK** - Relaunched offline. Rotated with [an active sawmill preview](v26-final-rotated.png), turned it and [built site 9](v26-final-mill.png). A force-stop preserved the sawmill and balances of [23, 37, 47 and 40](v26-final-cold.png). Inspected [Bag](v26-final-bag.png), [Upgrades](v26-final-upgrades.png), [Ready filter](v26-ready.png), [Quests](v26-final-quests.png) and [Wild Lands](v26-final-wild.png). Walked [on the map](v26-final-motion.png), collected [a light](v26-final-fire.png), used [Scout](v26-final-scout.png) and gathered timber. A second force-stop preserved [21% explored, one light and the loot](v26-final-resume.png). [Resume](v26-final-resumed.png) matched [the position before stopping](v26-final-timber.png). [Logcat sample](crash26.log) lists the error patterns checked.

## Verification commands

Run from the project root with Node, Chrome, Playwright, the Android toolchain and the existing local signing key available.

```powershell
$env:NODE_OPTIONS='--require=./tools/coverage26.cjs'
./verify.ps1
node --expose-internals tools/gaps26.cjs
node --expose-internals tools/audit26.cjs
./tools/package.ps1
```

- [Full verification](verification26.log) exited 0. It began before the Android checkpoint and final graphics guard changes. Its Android build steps included both fixes. The final suite was also run in separate groups on the final sources. [WebGL](context26-pass.log), [controls, audio and performance](final26.log), [menus and routes](final-ui26.log), [layouts and stations](final-screens26.log), [maps and doors](final-maps26.log), [systems and progression](final-rules26.log), [offline campaign](final-campaign26.log).
- 1,792 room views and 7,616 button positions, 960 entrances, 768 briefs at each of two sizes, 48 routes in each orientation. These are geometry and simulation checks. They do not press every visible button. Field fixtures included 20 regions and 1,000 layouts. Generated content tests covered 10,000 expeditions and 10,000 puzzle boards. Some progression simulations substitute successful encounters and puzzle solutions.
- SwiftShader forest frame times in the final performance sample were 31.1 ms median and 34.3 ms at the 95th percentile. The prior 62.2 ms 95th percentile and this sample are single software-rendered runs. Device, temperature and load can change the result.
- Browser audio tests checked decoding, signal, mute, mixer, scene changes, suspension and recovery. The emulator had audio output disabled. Android signature v2 and v3, launcher, alignment, target 36, 57 assets and universal bundle validation passed. Java emitted a deprecated API warning.


## Coverage and remaining risk

The final logs account for all 72 test scripts in [verify.ps1](../verify.ps1#L11). The mobile replay used accelerated travel and 38 dodge taps. All ten chapters completed and victory persisted after reload in 230.2 seconds of automation.

[Function evidence](Gaps-2.6.md) closes all 198 unobserved entries from the previous report. [Current source inventory](Audit-2.6.md) counts 1,474 of 1,474 JavaScript functions reached and 10,847 of 11,517 statement starts observed. [Remaining 670 positions](Unobserved-2.6.md) are absent from these traces. Some are covered separately by Node simulations. The worker event tests use a harness. Browser offline play is checked separately. Input includes controlled fixtures and direct calls to legacy helpers. Executing a function once does not prove all of its branches or UI access paths.

I used automated inspection across 12,511 first-party lines, manual source review in the changed and high-risk paths, three parallel reviewers in one round and three emulator candidates. I did not personally read and validate every line. There was no physical Android handset, user save, real speaker test or 320-hour human play study. The next checks should be sustained two-thumb combat on real devices, audio interruptions, low-storage writes and performance after prolonged play.

