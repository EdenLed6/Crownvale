# Crownvale 17.0 | From town to the right hunt

[Android test APK](../Crownvale-17.0.apk) · [ZIP](../Crownvale-17.0-Android.zip) · [SHA-256](checksums17.txt) · [Packaged checks](checks17.csv)

Version code 37. Export your kingdom under Settings > Your save before updating. Install over 16.1. Uninstalling can delete the local kingdom.

## Player walkthrough

- In the opening, follow the gold outline from [Build](evidence/17.0/home17.png) to [Sawmill](evidence/17.0/plan17.png), [Place](evidence/17.0/place17.png) and Save city. In timed mode, Work shows the crew and ETA. When the mill is complete, claim the chapter in Journal. [Cue logic](../web/guide.js#L254-L280)
- [Journal](evidence/17.0/focus-priority.png) gives the main objective the first position even when all three pins are occupied. [Hunts](evidence/17.0/focus-hunt.png) and [deliveries](evidence/17.0/focus-delivery.png) explain which actions earn credit. Changing focus never starts travel. [Journal layout](../web/journal161.js#L101-L140)
- At [Briarwood](evidence/17.0/trips-choice.png), the gold button follows the tracked hunt. Pale King opens the [special trail](evidence/17.0/trips-hunt.png). Pack Leader enters the ordinary dungeon. Clearing one cannot substitute for the other. [Alternate priority](evidence/17.0/trips-pack.png) · [Finder](evidence/17.0/trips-finder.png) · [Departure choices](../web/atlas.js#L136-L149)
- [Work > Production](evidence/17.0/research17.png) shares residents with construction, research and the Council. Assign bakers to the Windmill, sawyers to the Sawmill and masons to the Quarry. The highest building of each kind unlocks slots at levels 1, 3 and 5. One worker adds one unit of food, wood or stone on a victorious return. Seed bank, Trail signs and Mortar respectively add one unit per staffed profession. These are optional assignments. No victory bonus accrues while away or on a retreat or defeat. [Caps](../web/realm.js#L90-L132) · [Payment](../web/game.js#L279-L287)
- Defense now confirms [deployment](evidence/17.0/focus-deploy.png), hints when a [repair](evidence/17.0/focus-repair.png) is possible and restores rally when the final repair target disappears. [Controls](../web/front16.js#L134-L187)
- The renderer skips unnecessary hidden actor updates. Combat telegraphs have independent sound cooldowns. [Timing, audio evidence and limits](render17.md)

## Android walkthrough

API 36, 1080x2400, software graphics, audio disabled. Manual input used the normal Android controls through ADB. The first full candidate (A) was installed over 16.1. The final performance revision (B) was installed over A. The [16.1 save](evidence/17.0/android-hired161.png) had six workers, a collected gift and six gold. After installing 17.0 in place, [all three survived](evidence/17.0/android-work.png). Assigning a [baker](evidence/17.0/android-assigned.png) left [five idle on cold restart](evidence/17.0/android-restarted.png). Placing a [Sawmill](evidence/17.0/android-place.png) showed [Save city](evidence/17.0/android-save.png) then [Work](evidence/17.0/android-queued.png). Changing the [solo crew](evidence/17.0/android-buildcrew.png) to [four builders](evidence/17.0/android-crew4.png) raised speed to 3x with one idle worker.

The crew continued while the app was stopped. With [one second left](evidence/17.0/android-return.png), Work was still highlighted. At [completion](evidence/17.0/android-ready.png) the marker moved to [Journal](evidence/17.0/android-journal.png). [Claiming the chapter](evidence/17.0/android-claimed.png) moved the marker to [World](evidence/17.0/android-worldcue.png). [Map](evidence/17.0/android-atlas.png), [preview](evidence/17.0/android-pack.png), [road](evidence/17.0/android-enter.png) and [field](evidence/17.0/android-inside.png) all showed the pack leader objective. Auto Run started at 113 HP, fell to [99 HP](evidence/17.0/android-auto.png), then stopped at [85 HP](evidence/17.0/android-autohp.png) to let the player decide whether to fight.

The [installed digest](evidence/17.0/installed.txt) matched B. [Resume](evidence/17.0/android-bossB.png) restored the seven explored rooms, 12 collected items and the key. [Health was still 85](evidence/17.0/android-gateB.png). After a [manual fight](evidence/17.0/android-fightB.png), [defeat](evidence/17.0/android-afterB.png) retained 11 wood, nine stone, 13 food and nine gold from the trip. The remaining supplies were marked recoverable. The [city](evidence/17.0/android-homeB.png) kept 0/1 progress. [Work](evidence/17.0/android-staffB.png) allowed the new sawyer alongside the original baker, leaving four free. The Android crash buffer had zero matching package entries during this check. A separate browser test covers victorious returns.

After another [restart](evidence/17.0/android-relaunchedB.png), the player had 48 wood, 39 stone, 44 food and 18 coins. The [map preview](evidence/17.0/android-recoverB.png) offered recovery. The player chose [Ride](evidence/17.0/android-chooseRideB.png), crossed the river [on horseback](evidence/17.0/android-horseB.png), [arrived](evidence/17.0/android-arrivalB.png) and [withdrew](evidence/17.0/android-leaveB.png) before engaging. The [receipt](evidence/17.0/android-receiptB.png) showed 51, 42, 48 and 21, exactly the missing amounts. The tracked hunt remained 0/1. Neither unsuccessful trip paid a production bonus.

## Performance

On A under concurrent browser QA and emulator screen captures, [Android frame statistics](evidence/17.0/frames17.txt) showed 907 janky frames out of 1,081. Median 36 ms, p90 73 ms. This is a serious performance risk. The geometry microbenchmark alone cannot establish gameplay smoothness. Retest on a physical midrange phone with sustained movement, a mount, a developed city and a crowded siege.

On A, a separate [travel capture](evidence/17.0/travel-frames17.txt) gave 15 ms median and 18 ms p90. The [hunt](evidence/17.0/combat-frames17.txt) gave 53 ms median and 93 ms p90. These are WebView and software emulator frame statistics across different scenes. Comparing them does not measure an improvement.

Review then uncovered a recovery bug. After a slowdown the game loop admitted frames about every 33 ms at 60 Hz. High quality recovery required an average below 19 ms. [B recognizes the intentional cap](../web/world.js#L210-L230), gradually restores resolution and retries full speed after a stable interval. [The regression](../tests/render17.cjs#L10-L24) failed against A and passed against B. It checks a transient recovery, steady recovery and the graphics saver setting. The short [B ride and arrival sample](evidence/17.0/rideB.txt) during the second full suite measured 36 ms median and 61 ms p90. Android classified 109 of 138 frames as janky. This is a distinct route and load from A. Performance under real phone load is still open.

After browser QA ended, six alternating 650 ms horizontal swipes on the city still produced severe jank. [High detail](evidence/17.0/panB.txt) showed 64/64 janky frames with 133 ms median. [Battery saver](evidence/17.0/panSaverB.txt) showed 75/80 with 97 ms median. Both missed the smoothness target. These small software-rendered samples do not predict hardware performance. Try [Settings > High detail](evidence/17.0/android-settingsB.png) to switch to [Battery saver](evidence/17.0/android-saverB.png) for a lower graphics workload.

## Build and verification

- [Pilot](evidence/17.0/pilot.csv) passed 14 targeted checks. Reviewing the two-hunt screenshot prompted a separate collapsible section for the optional dungeon details.
- [A](evidence/17.0/candidate-a/checks.csv) passed the earlier 236 checks in one run. [Smoke verification](evidence/17.0/candidate-a/package.txt) reproduced the smoke APK and bundle. It also confirmed the complete package contained 210 web assets.
- [B](evidence/17.0/package.txt) is the download. [236/236](checks17.csv) passed in one run on assets extracted from this APK. The separate [timed opening](evidence/17.0/timed.txt) passed, including a real hunt, work bonus and reload. Both 16.1 and 17.0 have signer SHA-256 `6fe2baf6b1243724cad22d113263cc520c60375fce3d44375751fdbe37f6d4f8`. The ZIP holds a single byte-identical APK. The staging AAB is unsigned.
- [Two-win production test](evidence/17.0/fieldwork.txt) used a seeded Academy, Sawmill and Quarry, real assignment and research controls, two simulated victories and a simulated hour offline. [Seed bank](evidence/17.0/research17.png) raised food from one to two per win while wood and stone stayed at one apiece. Save import preserved all three assignments.

Reproduce with the [Android prerequisites](../android/README.md), Chrome and Playwright. Use a new extraction directory. The smoke test ran before the full candidate A. The final build and complete suite used the commands below.

```powershell
node tools/pack.cjs
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
./tools/stage-apk.ps1 -Destination ../stage17
Set-Location ../stage17
node tools/check91.cjs
node tests/mobile.cjs --timed-opening
node tools/fieldwork17.cjs
```

The [automated Classic run](evidence/17.0/run91-0.log.txt#L23-L26) reached chapter 10 with three upgrades and zero discoveries. Its first discovery came later, before the victory persistence check at 275.5 seconds. This is execution time for a scripted route. The new bonuses are optional. A research discovery still is not required for chapter 10.

## Remaining acceptance work

1. Test the opening with people who have never played. Ask them to build, staff, claim, pick a hunt and recover from defeat without help. Record incorrect taps and where explanation was needed. The marker and section ordering are implemented. Unaided comprehension is unverified.
2. Exercise physical Android hardware under sustained movement, large town, mounted travel and siege conditions. Inspect heat, dropped frames, simultaneous touch and speaker output with interruptions. The emulator has no audio output. The Web Audio test checks scheduled gain changes only.
3. Continue economic playtests before expanding production chains. Check whether a player can identify how a building or discovery changed the expedition outcome. Preserve the ability to play offline without compulsory logins.
4. The broader 17.1 to 17.4 roadmap still calls for regional consequences, supply chains, deeper branching stories, combat variety and long-duration human play. This release contributes workers, defense and first research incentives. No verified total for distinct play hours exists.
5. The 18.0 commercial work is separate. No production account deployment, cloud sync, rights clearance, iOS binary, store signing or publication. Monetization remains deferred.
