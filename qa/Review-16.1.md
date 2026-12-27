# Crownvale 16.1 | Workers and quest tracking

[APK](../Crownvale-16.1.apk) · [ZIP](../Crownvale-16.1-Android.zip) · [Checksums](checksums161.txt) · [Test matrix](checks161.csv)

Android playtest, version code 36. Install over the previous game. Back up your kingdom in Settings before updating. Uninstalling can remove local progress.

## How to play

**Work** shows workers, idle hands and two capacity indicators. Highkeep sets the administration limit. Completed cottages and manors provide beds, plus two at Highkeep. The lower limit wins. Highkeep 2 with two level-one cottages supports six workers even though the keep allows nine. Additional beds create vacancies. Gold hires workers. Prior residents in reserve return first, at no extra cost. [Rules and migration](workforce161.md) · [Population calculations](../web/realm.js#L82-L110) · [Recruitment](../web/jobs16.js#L177-L207)

**Journal** has three tabs. Active shows your primary, pinned and background goals. Available contains offers and a separate Locked section. Completed records earned chapters, defenses, investigations, orders and journey history. Track changes focus. Also track pins up to three extra goals. Remove a marker with its x. Accepted field jobs still earn credit in the background. Single-trip requirements must be met before returning. [Journal QA](journal161.md) · [Order credit](../web/jobs41.js#L84-L161)

**World** shows a gold diamond for primary, blue for secondary, a white exclamation for an offer and green for a claimable chapter. The next step and the larger objective share the existing adventure HUD. Tap that panel for the objective and discovered terrain. The pack leader belongs to ordinary Briarwood. The Pale King requires the special hunt. The return card separates a wrong trip, incomplete attempt, job payment and reward ready for collection. [Map QA](atlas161.md) · [Matching](../web/atlas161.js#L1-L12) · [Field and return](../web/trail161.js#L1-L78)

## Android upgrade walkthrough

All Android captures used an isolated API 36 emulator at 1080x2400 with software graphics. The first upgrade went from the published 16.0 APK to build B. The same installation then received final build D.

| Step | Observed result |
| --- | --- |
| Hire and start work in 16.0 | [Six workers](evidence/16.1/workers160.png), a [paid sawmill order](evidence/16.1/assign160.png) and a claimed gift survived. |
| Update to 16.1 | [Work](evidence/16.1/crewcap161.png) showed 6/6 for both caps, five idle and one assigned. [Four workers](evidence/16.1/four161.png) accelerated construction to 3x. |
| Pin an investigation during construction | [The empty bed](evidence/16.1/pinned161.png) stayed pinned while the [chapter advanced](evidence/16.1/claim161.png). Work completion initially left the open Journal stale. The new regression verifies live refresh on every tab. |
| Launch the final APK after update | [City](evidence/16.1/reloaded161.png) retained the finished sawmill, six workers and the investigation. [World](evidence/16.1/realmmap161.png) marked Briarwood in gold and Tales in blue. |
| Prepare and enter Briarwood | [Preview](evidence/16.1/briar161.png), [travel](evidence/16.1/travel161.png) and [arrival](evidence/16.1/arrive161.png) kept the pack leader goal. The [current objective](evidence/16.1/step161.png) identified the key. |
| Return without clearing | [Departure warning](evidence/16.1/leave161.png) and [receipt](evidence/16.1/receipt161.png) showed 0/1. A separate [offline browser hunt](evidence/16.1/timed.txt) verified success, work acceleration and reload. |

Additional browser evidence covers [wrong destination](evidence/16.1/mismatch161.png), [partial job and paid investigation](evidence/16.1/partial161.png), [three pins](evidence/16.1/journal-full.png), [history](evidence/16.1/journal-completed.png), [housing limit](evidence/16.1/housing.png) and [reserve](evidence/16.1/reserve.png). Browser tests use seeded saves for advanced states.

## QA record

The [matrix](checks161.csv) preserves initial failures and the latest result for each of 231 checks. Its final results comprise 190 from build B, 26 from C and 15 from D. All have a passing result. Each row links to the respective stage log.

| Stage | Result and action |
| --- | --- |
| [A](evidence/16.1/a.csv) | 229/231. Corrected duplicate quest wording and the three-pin layout. Further checks isolated a beacon overlapping the sluice. The nearest story gate now wins an exact tie during manual play. |
| [B](evidence/16.1/b.csv) | 230/231. The map test exposed an unowned equipment fixture while calculating possible loot. Replaced simulated departure with [shared room generation](../web/dungeon.js#L29-L72). An Android check exposed [stale construction status](evidence/16.1/staleafter161.png). Added [Journal refresh](../web/journal161.js#L90-L107) and tests for the three tabs. |
| [C](evidence/16.1/c.csv) | 39/39 affected checks passed. A separate screenshot review found the chapter caption above Completed. Limited that caption to Active. |
| [D](evidence/16.1/d.csv) | 15/15 affected checks and timed opening passed on the final extracted APK. In-place Android launch and the quest walkthrough above passed. |

Reproduce from the project root with [Android requirements](../android/README.md), Chrome, Node and Playwright. Use a fresh stage for each package.

```powershell
node tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
./tools/stage-apk.ps1 -Destination ../stage161
Set-Location ../stage161
node tools/check91.cjs
node tools/check91.cjs trail161 journal161 atlas161 workforce161 front16 jobs16 world15-oath world15-sagas world15-trips world15-stories hall14 returns10 roundtrip10 story10 story10-ui atlas6 atlas7 route91 world91 phone8 routes43 jobs41 fieldguide4 inquiries4 atlas4 map31 guide31 packs30 pack-map30 routes29 travel-load29 routes28 world27 maps25 dungeon world23 atlas22 travel22 return21
node tools/check91.cjs city151 ceremony30 journal161 atlas161 trail161 workforce161 guide31 jobs41 atlas4 roundtrip10 jobs16 dungeon world15-stories fieldguide4 hall14
node tests/mobile.cjs --timed-opening
```

All 210 web assets matched. The standalone HTML was rebuilt identically. The APK and universal conversion passed Android checks. Version 16.0 and 16.1 share certificate SHA-256 `6fe2baf6b1243724cad22d113263cc520c60375fce3d44375751fdbe37f6d4f8`. The ZIP contains one APK, byte-identical to the download. Signing credentials are kept outside Git.

## Remaining validation

The debug-signed APK is for testing. The staging bundle remains unsigned. No store submission took place. Physical-device frame pacing, speaker quality, first-time player comprehension and long-term balance still need human testing. The automated Classic campaign reached persisted victory in 273.4 seconds. This measures test execution only. Timers, storage limits, reserve recovery and 336 field orders were also exercised with fixtures. None of those runs establish 200 hours of distinct play.
