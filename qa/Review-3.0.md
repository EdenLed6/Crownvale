# Crownvale 3.0 | Private Android playtest

Install as an update over the existing test build. Do not remove the old installation. A locally signed build is distinct from a Google Play release. Earlier [long campaign limits](Review-2.8.md) and [device performance limits](Review-2.9.md) still apply.

## Changes and focused evidence

| Area | What to try | Code and proof |
| --- | --- | --- |
| City | Pinch from 0.5x to 2.5x, twist in either direction around the midpoint and pan. Place a building after rotating. Repeat in the city survey. Reset with the target or compass. | [Gesture code](../web/game.js#L531), [camera QA](camera30.md). 14 touch layouts, 1,024 corner projections and 35 toolbar controls. |
| River | The fixed decorative bridge and its reserved space are gone. Build a crossing using your own road or bridge tiles. The river and player creations remain. | [Routing](../web/civic.js#L101), [city](camera30-far-final.png), [editor](camera30-streets.png) |
| Exploration | Look for open arches. Tap the opening or walk through. The room map grows with discovery. A purchased chart can still provide information. | [Door and loot checks](doors30.md), [before](doors30-before-entry.png), [after](doors30-entry.png). 1,792 views and 960 entrance positions. |
| Loot | Indoor wood is salvaged timber, with bread, crates, masonry and other supplies appropriate to the location. A short sword gives +3 attack or a field manual reduces incoming damage by 2 for the trip. | [Room sources](../web/chambers.js#L110), [finds](../web/legends.js#L40), [cache](doors30-cache.png) |
| Upgrades | Compare current and next output in Upgrade. Choose one role free at level 4. The bonus grows at 8 and 12. A switch costs 20 gold. Gear, hunt and training each show their actual effects. | [Role design and QA](rank30.md), [role screen](role30-eighth.png), [upgrade](role30-upgrade.png), [hunt stats](role30-wolf.png) |
| Defeat | The knight falls, color drains and the recap identifies the fatal attack. One quarter of each basic resource collected that run, rounded down, is left at that destination. Cleared trips, voluntary retreats, XP, permanent equipment, discoveries and steel are protected. | [Cause](../web/hunt.js#L127), [drop](../web/endings.js#L3), [defeat](session30-fallen.png) |
| Recovery | Revisit the destination by foot or horse. A pack is collected on arrival, outside the new trip's unsecured loot. Turning back before arrival keeps it on the map. | [Pack validation](../web/rules.js#L190), [world marker](../web/atlas.js#L23), [arrival](../web/travel.js#L82), [48 locations](packs30.log) |
| Victory | Clearing the objective triggers a musical cue. The animated homecoming includes the equipped weapon, moving camera, a crown, XP, treasure and gained benefits. Bosses receive a larger fanfare. Chapters and bells have distinct celebrations. | [Presentation](../web/endings.js#L48), [pose and camera](../web/endings.js#L95), [wolf win](session30-conquered.png), [chapter](ceremony30.png) |

## Verification

- `./verify.ps1` ran until [a regression test still expected the old rescue message](verify30.log). [Updated assertion](../tests/edges27.cjs#L66) now requires defeat, the broken oath and the actual Frostbite attack. The remaining suite resumed at that script. [Continuation](verify30-oath.log).
- `node tests/consequences30.cjs --before` reproduced the [absence of consequences](consequences30-red.log). The next [failure](consequences30-run.log) exposed a stale door marker when returning to town. [The guard](../web/game.js#L150) skips old doors after leaving. `node tests/consequences30.cjs` [passed](consequences30-fix.log) 15 result layouts plus save and recovery checks.
- `node tests/packs30.cjs` [passed](packs30.log) all 48 keys using accelerated travel intervals. Each test verified the other 47 packs stayed put. `node tests/ceremony30.cjs` verified 24 successive returns with 42 allocated geometries after each, reduced motion, Back and milestone banners. [Color mismatch](ceremony30-red.log) corrected on the parchment journal. [Repack, final ceremony and cache checks](ceremony30-final.log).
- `node tests/hunt-session30.cjs` [passed](session30.log) a real-time automated touch session in offline Chrome using an earned chapter-ten save. The hero gathered seven wood and died to a wolf. One wood stayed behind and six were banked. The next visit restored one wood. Four timed dodges, the brass key and a Pale King victory followed. The fourth hunt win persisted on reload. This session used touch and hold controls and normal combat timing. It does not measure a human player's enjoyment.

## Music

Nine original Sound recordings join the existing peaceful town theme, environment bed and effects. The new cues cover woodland, coastal and dungeon travel, danger, combat, bosses, victory, coronation and defeat. [Scene logic](../web/audio.js#L91) ignores hidden enemies. [Mixer](../web/audio.js#L108) fades between tracks, using the existing music slider. The WAV sources and continuation files are kept outside the Android package.

- `node tests/music30.cjs` [failed before](music30-red.log) and [passed after](music30-run.log) the score work. Six music loop seams, result cues and pause/resume were checked.
- `node tests/audio28.cjs --meter` [passed](audio30-meter.log) 133.76 seconds at full volume, 355 effects and 17,373 readings. Maximum sampled peak 0.451, no sampled ambient dropout. The missing-track tests also passed. This measures digital output, not a phone loudspeaker.
- `node tests/audio26.cjs` [passed](audio26-run.log) recovery from a missing track. The [rematch](session30.log) switched from fight to lament and later from boss music to coronation.

## Android update and manual review

- The [suite continuation](verify30-oath.log) completed the offline ten-chapter playthrough in 228.5 seconds with 34 dodge taps. The automated campaign uses accelerated road steps. The separate rematch used normal road timing. The embedded and offline sound checks decoded all twelve recordings.
- Used the dedicated emulator-5584, API 36, Android WebView 133, 1080 x 2340, software GPU, airplane mode enabled. Its audio output is disabled. No physical Android phone, Bluetooth device or speaker was attached.
- Ran `adb -s emulator-5584 install -r .\release\android\Crownvale.apk`. [2.9](v30-baseline.log) to [3.0](install30-upgrade.log) preserved the in-progress Pale King quest at 133 HP with one room explored. Compare [old map](v30-before.png), [new map](v30-new-map.png), [old entry](v30-old-entry.png) and [new entry](v30-new-entry.png).
- Collected timber, [read tracks](v30-tracked.png), tapped an [unmarked arch](v30-through-arch.png), reached [the third room](v30-guard.png) and allowed the wolf to defeat the hero. The [defeat scene](v30-android-defeat.png) recorded the bite and showed two of eight wood dropped, six delivered.
- Used `adb -s emulator-5584 emu event send` with two touch slots. Compare [city](v30-city.png), [twist and spread](v30-city-turned.png), [Plans](v30-building.png), [pinch and twist](v30-editor-twist.png), [Streets](v30-streets.png) and [Streets after rotation](v30-streets-wide.png). Street count and stock were unchanged and Undo stayed disabled. Confirmed [Upgrade](v30-house.png) and [locked Roles](v30-roles.png) on the same cottage.
- Manual inspection found an [overlapping bag icon](v30-world.png) and [missing pack summary](v30-pack-details.png). `node tests/pack-map30.cjs` reproduced [the problem](pack-map30-red.log). Updated [the badge and destination preview](../web/atlas.js#L23). [Final layout check](pack-map30.log) covered 144 marker positions and 12 previews.
- After the final [map patch and bundle validation](verify30-map.log), installed the [final build](install30-final.log) over the same offline test save. The [marker](v30-final-bag.png) and [exact preview](v30-final-preview.png) persisted. I [rode back](v30-final-ride.png) and saw [two wood restored](v30-final-recovered.png). [Android log scan](v30-logcat.log) found no matching crash, ANR, GL or console errors.
- Final artifact SHA-256 `45ca9c7a0345f00fbd62928a02188bf7c675811338f1b5d20569ee6b80c76701`. The APK contains 68 verified assets. The bundle remains unsigned for the release owner.

### Final targeted commands

```powershell
$ErrorActionPreference='Stop'
foreach($file in 'web/travel.js','web/atlas.js'){node --check $file;if($LASTEXITCODE){throw $file}}
foreach($check in 'tools/pack.cjs','tests/cache26.cjs','tests/atlas22.cjs','tests/world23.cjs','tests/travel22.cjs','tests/packs30.cjs','tests/sound21.cjs'){
 node $check
 if($LASTEXITCODE){throw $check}
}
& ./android/test.ps1
& ./android/build.ps1
& ./android/bundle.ps1 -CheckUniversal
Copy-Item -LiteralPath ./Crownvale.apk -Destination ./release/android/Crownvale.apk
'PASS 3.0 final map and builds'
adb -s emulator-5584 install -r .\release\android\Crownvale.apk
./tools/package.ps1
```

The complete suite ran in stages. After the two presentation fixes, targeted tests covered the changed areas. Public release, real device performance, external speaker behavior and long-term enjoyment remain unverified.
