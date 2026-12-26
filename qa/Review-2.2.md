# Crownvale 2.2 | Private Android build 7

**Decision.** Suitable for an offline Android playtest. Hold a public release. The original 2.1 files remain under backup-v2.1. The APK installed on the emulator matches the final exported APK.

- Android ID games.crownvale.realm. API 26 minimum, target 36, OpenGL ES 3.0. Local test signer. Source [AndroidManifest.xml](../android/AndroidManifest.xml#L3).
- SHA-256 2B3C25B33C3566D57C8C87C3E91F4B5929A85E697399647C52D8484881256372. See [installation log](install22.log).
- [Decision principles and reference research](../docs/Design-2.2.md) and [Google Play and iOS checklist](../docs/RELEASE.md).

## Review by player action

| Task | Change | Evidence |
| --- | --- | --- |
| Pick a building | 35 buildable plans use rendered 3D models. Highkeep already exists. Seven brush pieces use the same preview pipeline. Timing, quantity and upgrades use shared stats. | [Catalog](v22-plans.png), web/town.js:194-269, web/hall.js:19-63 |
| Plan a street | Pick a tile or two endpoints. Water becomes a bridge on a road. Blocked lines leave no partial stroke. Undo, Done and Cancel are distinct. The central bridge is reserved. | [Editor](v22-endpoint.png), web/town.js:110-176, web/rules.js:112-120 |
| Watch a settlement grow | Scenery and population clear during edits. Roads, buildings and painted work stay legible. Outside editing, walkers, carts, growth, smoke, hoists, mill wheels and hammers show activity. Test populations rose from 5 to 19 to 32, with 14 in the battery saver sample. | [Town](v22-final-restart.png), web/world.js:148-157 and 741-761, web/civic.js:95-291, verification22.log:41-68 |
| Find a building | Tap the small city map, then a building to focus it. All land reveals the wider city. | [Map](v22-final-city.png), web/travel.js:129-155 |
| Choose an outing | Four dungeons and twelve open areas have illustrated map pins. Preview time, danger and rewards before departing. Sagas, trials, hunts and oaths use the trip system as well. | [World](v22-final-atlas.png), [Wild lands](v22-final-wild.png), web/atlas.js:175-205, web/travel.js:3-20 |
| Travel | First visits use active travel with route choices on long journeys. No holding a button or continuous steering. Walk time is 3 to 25 seconds before upgrades. Arrivals chart routes, including a trip that later ends early. Rides benefit from up to 20 road tiles, stables, districts and charters. | [Crossing](v22-final-road.png), [Return preview](v22-final-ride.png), web/travel.js:40-126 |
| Read a quest | One clue, goals and rewards. Story and side progress expand locally. Claims and judgment stay in the book. No solution links. A failed test on the prior UI exposed plan:mill and tales. | [Journal](v22-journal.png), web/guide.js:34-62, tests/travel22.cjs:10-14 |
| Compare usability | At 360 x 740 the starting journal went from 54 visible English tokens in 2.0 to 18. Its enabled controls went from 6 to 1. The larger plan previews increased full catalog height from 2934 to 4320 CSS pixels. Use category filters to narrow it. | [Clarity numbers](clarity22.log) |
| Lose connectivity or suspend | Offline on emulator-5584, Android 16. Installed 2.2 over 2.1 without clearing storage, in the middle of a Briarwood expedition. Screens before and after were byte-identical. Reopened the Saffron fork after Home and force-stop. On the final installed build, fed the mule, arrived in the desert, returned to town, then force-stopped again. Food persisted at 53, down from 55. Saffron remained charted with 11s walking or 6s riding. | [Before](v22-before.png), [Updated](v22-migrated.png), [Arrival](v22-arrive.png), [After restart](v22-final-restart.png) |

## Verification ledger

Run from the repository in PowerShell 7 with the prerequisites in README. The checks passed across the main run and targeted reruns. The original failed assertion is retained in the log.

- `./verify.ps1` ran the packer, syntax checks and tests through city-ui. It stopped because a reward showed only an ingot. Restored the steel label, then ran `node tools/pack.cjs`, `node tests/city-ui.cjs`, `node tests/touch-city.cjs`, `node tests/flows.cjs`, `node tests/outdoor.cjs`, `node tests/mobile.cjs`, `./android/test.ps1`, `./android/build.ps1` and `./android/bundle.ps1 -CheckUniversal`. Passed. [Combined run](verification22.log).
- A legacy field fixture accidentally began a second road before testing an already arrived hero. Changed setup to use startWild for those field-only cases. The first case still exercises touch departure and the trail. `node tests/frontiers.cjs` passed, including all nine climate palettes.
- A new import regression exposed a premature map dialog. Guarded status during travel. Adjusted travel timing on slow frames, changed canvas painting for Android previews, and corrected the Settings version. Repacked and ran `node tests/resume22.cjs`, `node tests/travel22.cjs`, `node tests/editor22.cjs`, `node tests/atlas22.cjs`, `node tests/sound21.cjs` and `node tests/clarity21.cjs`. Passed. [Confirmation](confirmation22.log). The new import suite is included in verify.ps1. All 41 distinct listed test scripts have passing results across these runs.
- `node tests/flows.cjs --store` and `node tests/landscape-store.cjs` passed and refreshed the eight store captures. `adb -s emulator-5584 install -r .\release\android\Crownvale.apk` succeeded. The installed base.apk digest matched the final file. Signature, alignment, launcher and 55 packaged assets checked. No production signing or upload.
- Test-only follow-road.cjs advances the simulation between real taps in destination suites. travel22.cjs checks an actual timed walk and ride separately. The automated offline opening campaign reached chapter 10, Highkeep 3, blade 2, 11 buildings, 3 upgrades, one discovery, equipped gear and 3 keepsakes. The script includes optimal play, and its 257.8 seconds cannot predict human completion time. See verification22.log:186-187.
- Frame tests used Chrome software rendering. Town p50/p95 21.8/23.3 ms. Capital 20.7/26.3 ms. No GPU resource growth measured. Sound tests found signal, independent mixing, mute, persistence and pause/resume with embedded and offline audio. No physical phone, speaker or thermal test.

## What remains uncertain

One earlier staging run briefly omitted two town models on first open. Reopening showed all seven. One force-stop of that staging version restored the prior dungeon instead of town. Later interruption tests and the final APK cold start preserved the recorded state. The exact cause of that earlier rollback is unconfirmed. Check save transfer and interruptions on real hardware before public release.

The 96-chapter simulation substitutes puzzle answers and combat victories. Four trail geometries and eight event types can recur. The longer plan catalog also needs observation with real players. To reach 320 hours with 20 percent town time, the simulated casual route would require roughly 14.2 minutes per stage. The tests establish reachability. Sustained enjoyment remains unverified. The next evidence should be voluntary return sessions and player descriptions of distinct choices.
