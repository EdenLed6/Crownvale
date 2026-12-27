# Crownvale 17.5 | Quest landmarks

[Android APK](../Crownvale-17.5.apk) · [ZIP](../Crownvale-17.5-Android.zip) · [SHA-256](checksums175.txt) · [Test matrix](checks175.csv)

## How to read the map

Open **World** with a tracked expedition. The map opens on the appropriate region. Only one quest gets a floating title and progress caption. You can still pan, zoom or change tabs. The current tab stays open when you are looking elsewhere.

Tap **Quests** beside the zoom controls. Choose **Active**, **Available** or **Completed**. A crosshair on a row previews its destination on the map. The preview does not accept a quest, change tracking, start a trip or consume supplies. Close the drawer with the cross or Android Back. Reopening World starts with Active. Change your actual tracked quest in Journal.

| Mark | Meaning | Example |
| --- | --- | --- |
| Gold diamond | Primary objective | [Briarwood](evidence/17.5/wolf.png) |
| Blue diamond | Other active quest or commitment | [Parallel quests](evidence/17.5/active.png) |
| Exclamation point | Available task | [Ferry house](evidence/17.5/ferry.png) |
| Green check | Ready to claim in Active, previously finished in Completed | [Claim](evidence/17.5/claim.png) · [History](evidence/17.5/completed.png) |
| Lock | Destination requires the displayed chapter | [Realm](evidence/17.5/androidMap.png) |

The location and the exact trip are separate. At Briarwood the [two departure choices](evidence/17.5/two-trips.png) separate the Pale King hunt from the regular Pack Leader dungeon. Starting the regular trip still cannot complete the special hunt. Investigations share one rotating landmark in the Realm compass position. Choose the investigation in the drawer to show its starting location. Each case retains its own clues.

Tasks without an outdoor destination show where they belong. Town work, Journal deliveries, Sagas and Trials do not receive fictional dungeon coordinates. An untracked quest with an exclamation point may still require acceptance in the Journal. Completed is a review of recorded chapters, orders, resolutions and other saved milestones. It does not grant a second reward.

## What changed after review

| Problem reproduced | Correction | Evidence |
| --- | --- | --- |
| A survey first opened on Realm. Its place name was cut off | Open at the primary region and keep manual navigation separate | [17.4](evidence/17.5/17.4/wild.jpg) · [17.5](evidence/17.5/survey.png) |
| The gold dot for the Pale King appeared on Tales, while the regular dungeon had an offer | Resolve the geographic destination and distinguish the actual trip buttons | [17.4](evidence/17.5/17.4/wolfOnlyCheck.jpg) · [17.5](evidence/17.5/wolf.png) |
| A caption clipped at the edge of a 320 pixel screen | Shift the caption and tail, try both vertical positions, then zoom when necessary | [320 by 480](evidence/17.5/field320.png) · [568 by 320](evidence/17.5/field568.png) |
| The Empty Bed only identified its starting location in the footer | Display the investigation entrance on the same map | [17.4](evidence/17.5/oldCase.png) · [17.5](evidence/17.5/androidMap.png) |
| Active emphasis remained visible in Available | Keep the map markers and current filter together, independent of saved tracking | [Active](evidence/17.5/androidFilters.png) · [Available](evidence/17.5/androidOffers.png) · [Empty history](evidence/17.5/emptyRecord.png) |

[Location and quest rules](../web/map175.js#L6-L74) · [Map presentation](../web/map175.js#L75-L141) · [Filters and caption placement](../web/map175.js#L142-L198) · [Departure choices](../web/atlas.js#L137-L151)

## Android walkthrough

Used a separate API 36 software emulator. Tracked The Empty Bed on [17.4](evidence/17.5/baseline.txt), returned to the launcher and installed candidate B with `adb install -r Crownvale-17.5.apk`. Installed the final build C over B after rebooting the emulator. The certificate matched 17.4. The [installed digest and version](evidence/17.5/installed.txt) match the [packaged APK](evidence/17.5/package.txt).

1. The [upgraded town](evidence/17.5/upgraded.png) retained its resources and the tracked quest at 0/6.
2. Tapped World, then the Hearth Inn marker. The [investigation](evidence/17.5/innDossier.png) opened. Found one clue and used Android Back. The [map showed 1/6](evidence/17.5/afterClue.png).
3. Opened Quests, previewed the Ferry house in Available and inspected Completed. Closed the drawer and returned to town. Force-stopped the app and launched it again. [Town](evidence/17.5/resume175.png) and [World](evidence/17.5/restoredMap.png) retained the original quest at 1/6.
4. Switched to [Frontiers](evidence/17.5/androidFrontiers.png), zoomed and [panned](evidence/17.5/panWorld.png). The gold indicator pointed back to Realm.
5. Reopened [World on C](evidence/17.5/releaseMap.png) and the [Active drawer](evidence/17.5/releaseBook.png) on the same kingdom. Both displayed the investigation at 1/6. The [Briarwood preview](evidence/17.5/tripC.png) warned that the trip would give no primary quest credit. Dismissing it [restored the caption](evidence/17.5/restoredC.png).

## Reproduction and limits

- `node tests/atlas175.cjs` checks tracking, trip identity, filters, Back, progress, touch targets and layout. The initial regression failed with Realm selected instead of Wild lands. Further checks failed on a clipped caption, missing investigation marker and two stale highlights before their fixes.
- `node tools/mapmatrix175.cjs` passed [164 placements](evidence/17.5/route-matrix.txt) against extracted release assets. It exercises 36 distinct order locations plus five special quest fixtures on four viewport sizes, checking geometry, touch access and save stability.
- `node tools/check91.cjs` ran a [17-test pilot](evidence/17.5/a.csv) on candidate A. Candidate B includes the investigation landmark, revised filtering and the extended regression. The [full run](evidence/17.5/b.csv) passed 240 of 241. [roundtrip10](evidence/17.5/b-run91-3.log.txt#L391-L425) caught duplicate text when a destination sheet opened. Build C hides the map caption behind an open sheet. The [28 affected checks](evidence/17.5/c.csv) passed on C, including roundtrip10 and a new check for restoration after dismissal. The [combined matrix](checks175.csv) uses 28 results from C and 213 from B.
- B completed the offline campaign and restored victory in [the mobile controls test](evidence/17.5/b-run91-0.log.txt#L23-L28). `node tests/mobile.cjs --timed-opening` also passed [offline opening and recovery](evidence/17.5/timed.txt).
- `node tools/pack.cjs`, `./android/test.ps1`, `./android/build.ps1`, `./android/bundle.ps1 -CheckUniversal` and `./tools/stage-apk.ps1` verified version 17.5, code 39, target 36, signature, alignment, 213 extracted assets and standalone HTML. The AAB is unsigned. The ZIP contains the same signed APK.
- Run `node tools/audit175.cjs` from the checkout root to check recorded test names against logs, report links, release checksums and the installed APK digest.

The walkthrough used the Android emulator. The other map fixtures use Chrome touch emulation with seeded states. Physical-device testing and unaided first-time player comprehension remain open. This is a map and navigation update. The longer-term balance and human playtime questions in the [17.4 review](Review-17.4.md#remaining-acceptance-work-from-170) remain open.
