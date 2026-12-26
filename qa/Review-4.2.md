# Crownvale 4.2 | Android test release

**Ready for private offline testing. Hold public release.** Version 4.2, code 20, package games.crownvale.realm, minimum API 26, target 36. Same private test signer. Save a recovery code in Settings > Save transfer & recovery, then install over the existing APK. Keep the installed game until the kingdom is confirmed intact. The Android ZIP contains the same APK.

## What to try first

- Open an expedition map and expand **Auto Run**. Pick nearest, wood, stone, food or chests. Reserve locks for manual picking or take basic loot. Enable **Pause at 35%** for risky fights. Preferences persist. A route is local to the expedition. Manual timing still matters for weapon techniques. [Controls](v42-preferences-adb.png). Source web/path42.js:3-67 and web/journey41.js:54.
- Start a fresh **Frontier** expedition. Across 20 regions, five terrain families use different crossings. Choose pace, visibility or protection. Look for gold sparks and use Unearth for one discovery per region worth 1 insight and 15 XP. Existing 4.1 expeditions keep their original terrain. [Riverbanks](../store/v42/04-riverbanks.png) and [grotto](../store/v42/05-grotto.png). Source web/lands42.js:6-23,73-108,122-209.
- Open **Bag > Relics**. Two slots per kit support 20 regional relics and ten paired bonuses. Risk levels 1, 3 and 5 control upgrades. Try a timed defensive move and counter. Six weapon techniques reward active play. The 40 existing wardens use ten environmental patterns in later phases. [Relic screen](v42-checked-relics.png). Source web/combat42.js:21-132.
- Visit **World > Tales > The River Charter** after reaching chapter 2 and winning an expedition. Five investigations include two puzzles. Choices favor the Iron Guild or Riverfolk. **Highkeep > Charters > River trade** manages cargo and districts. **Bazaar > Trade** offers visiting merchants. Progress comes from victories. [Decision](v42-choice.png). Source web/quests4.js:92 and web/city42.js:3-110,128-185,203-304.
- The active province shows progress out of eight instead of the whole campaign count. Linked passages retain both scenes during movement. The underlying dungeon network still uses rooms. Reduced motion skips the animation. Source web/guide.js:69,108,153 and web/path42.js:69-122.

## Defects caught during review

1. Held input could be lost across passages. Preserve live pointer capture and discard stale input. Check all four directions, touch and keyboard. [East](v42-passage-E.png), [north](v42-passage-N.png). Source web/guide.js:153 and web/path42.js:69-122.
2. The Android wardrobe could show an empty character on cold launch. An extra redraw failed intermittently. Render the equipped 3D model independently on Android and handle empty browser readback. [Before](v42-inventory.png), [cold A](v42-mirror-a.png), [B](v42-mirror-b.png), [C](v42-mirror-c.png), [turned](v42-turn.png). These cold launches preceded the last terrain patch. Source web/gear4.js:176,392.
3. Android inspection caught shoreline geometry hiding the hero. Swapped depth and height produced values up to 35.69 in magnitude. Added a height assertion for all 20 regions. Reinstalled over the same saved Alderfall expedition and walked along the shore. [Before](v42-alder-entry.png), [after](v42-shore-checked.png), [moving](v42-shore-walk.png). Source web/lands42.js:126 and tests/lands42.cjs:73.
4. Saver recovery was calibrated above the frame cap. The overloaded test previously stayed at 0.67 resolution scale. Recovery now reaches 1.0. Combat warnings, harvesting and footfalls use local sound assets. Stereo and lifecycle checks measure signals, not listening quality. Source web/audio.js:167-175 and web/world.js:199.
5. Removed a duplicated story receipt and a conflicting hint selector in the gear UI. Regression coverage in tests/city42.cjs and tests/kit21.cjs. Source web/city42.js:203-227 and web/combat42.js:96.

## Executed checks

134 of 134 distinct scripts listed in verify.ps1:11 passed across four initial groups and targeted reruns. See verify42-a.log through verify42-d.log and final42-a.log through final42-e.log in this folder. This count combines iterations. Only the relevant subsets were repeated after corrections. Browser tests include accelerated play and seeded fixtures.

| Command from project root | Evidence |
| --- | --- |
| `node tests/path42.cjs --shots` | Held input, four transitions, loot preferences, reload, low health pause and traps passed. |
| `node tests/gather32.cjs` | 688 routes, zero blocked in this sample. |
| `node tests/lands42.cjs --shots` | 1,200 layouts, 3,600 crossing paths, 20 regional rewards, reload, height bounds and six phone views passed. |
| `node tests/combat42.cjs --shots` | 60 awards, 80 phase cases, ten patterns, six techniques and ten malformed saves passed. |
| `node tests/city42.cjs --shots` | 32 decision paths, four chains, six merchant encounters, nine malformed saves, puzzle and cargo reload, duplicate awards and 12 layouts checked. |
| `node tests/mirror4.cjs`, `node tests/gear4.cjs`, `node tests/kit21.cjs` | Empty image fault injection, 150 equipment entries, touch equip, kit persistence and narrow screens passed. |
| `node tests/mobile.cjs` | Accelerated browser run in 267.4 seconds through the original ten chapters, 28 dodge taps, equipment, research and save persistence. |
| `node tests/sound42.cjs` | Stereo effect values near -0.715 and +0.715, mute, background and saver recovery passed. |
| `node tests/performance.cjs --benchmark` | [SwiftShader benchmark](benchmark42.log). Isolated p95 in ms for town 23.0, capital 21.9, forest 27.7, dungeon 21.8 and saver 35.6. Zero measured resource growth in these samples. Forest reached 38.7 ms under parallel load. Hardware results remain unknown. |
| `node tools/pack.cjs`, `node store/capture42.cjs` | Offline web build and eight staged 1080 by 1920 listing captures. [Preview](store42.png). |
| `./android/test.ps1`, `./android/build.ps1`, `./android/bundle.ps1 -CheckUniversal` | [Reproducibility check during development](smoke42.log). [Final build](build42-shore.log) checked 92 assets, signature, launcher, alignment, no permissions and universal conversion. Java reports a deprecated API warning. |
| `adb -s emulator-5584 install -r .\Crownvale.apk` | Offline Android 16 emulator. [4.1](v42-before.png) to [4.2 candidate](v42-after.png) retained level 5, resources and goal. Tested first charter choice, gear rotation, expedition settings and walking. Final replacement resumed the same active frontier. [Installed hash](install42-final.log). |

APK SHA-256 `C7ECF56D6E5EBA48385AC8FFA4DBF6F878738193CA110620AFF478C3EEA3B6CB`

## Open release gates

- Physical Android testing still needs touch, sound over speaker and headphones, interruption recovery, riding, sustained frame times, temperature and battery on real hardware. The emulator used software graphics with audio disabled.
- Auto Run makes repeat collection easier but may remove too many decisions. Test whether players voluntarily switch to manual play for locks, defensive timing and discoveries. Compare sessions with and without automation before increasing rewards or grind.
- For the 320-hour target, record active offline hours, goals understood without help, routes repeated, meaningful choices, last new discovery, city changes and the player's reason to return or stop. Review at 1, 5, 20, 80, 160 and 320 hours. Include long gaps and weekend sessions. Separate forced repeats from voluntary mastery. No human 320-hour run has been established.
- Production signing, Play Console checks, real testers and store review remain open. The AAB is unsigned. iOS has a checklist only. See [release checklist](../docs/RELEASE.md) and [draft listing](../store/LISTING.md).
