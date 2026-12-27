# Crownvale 18.9 Android playtest

[Signed APK](../Crownvale-18.9.apk) · [Same APK in a ZIP](../Crownvale-18.9-Android.zip) · [Checksums](checksums189.txt) · [Test results](checks189.csv)

One offline installation covers the 18.0 through 18.9 work. Export the kingdom from Settings > Your save before upgrading. Install over 17.9 and keep the app data. The Android version code is 41. Use the ZIP if your browser cannot download the APK directly.

## What to try first

1. **Town**. Tap a control to start the medieval soundtrack. Check Music, Ambience and Effects individually in Settings. Saved mute settings are retained. The old market voices have been removed from this build. [Recordings, rotation and listening tests](audio189.md)
2. **World > Tales > Witnesses**. Choose an illustrated investigation and one of two witnesses. Solve the clue, check Active on the map and tap the named case to see its region. The green panel shows the field goal. You can return alive with evidence before beating the local boss. Confirm your verdict back in Witnesses. [Cases](tales189.md) · [Android board](evidence/18.9/androidWitnesses.png) · [Clue](evidence/18.9/androidLead.png) · [Field condition](evidence/18.9/androidEvidence.png)
3. **World > Frontiers**. A regular trip has one departure button. Open a charter to change that button to the contract name. Collapse it to switch back. Storms, danger and charter directions take priority on the HUD. The minimap retains the local goal and evidence requirement. [Trip](evidence/18.9/androidAlderfall.png) · [Charter](evidence/18.9/androidCharter.png) · [Minimap](evidence/18.9/androidMinimap.png)
4. **Hero**. Hold Strike, land the power hit and return victorious with your weapon. Earn marks in different places for a new move, cheaper charge and stronger techniques. [Weapon and craft guide](hero189.md)
5. **Town and defense**. Try two related buildings within seven tiles. A district changes play. Compare a regional promise with its rival on a different save. [Districts, field consequences, defense and economy](realm189.md)

## Scope and limits

| Area | Delivered in the combined build | Limit or next acceptance check |
| --- | --- | --- |
| 18.0 Phone controls | [Town dock](evidence/18.9/androidTown.png), Work and illustrated Journal focus | Observe first-time players finding workers and research without help |
| 18.1 Quest clarity | [Cases and other filters](evidence/18.9/androidFilters.png), separate map preview, named departure and completed book correction | A new lead appears in Active. If the map stays on Available, switch tabs. The Journal still has dense sections |
| 18.2 Investigations | 24 written cases in six arcs, 48 leads, 30 recurring characters, six final hearings | Illustrated scenes and recurring goal types. These are not 30 animated 3D NPCs |
| 18.3 World changes | 20 incidents, competing promises, four loyalties and lasting terrain changes | Ten underlying objectives. Some maps retain their existing paths |
| 18.4 Saga campaign | Twelve distinct book objective sequences, verdict effects and recent encounter memory | Shared environments and recurring activities remain |
| 18.5 Equipment | Eight paths, 16 techniques, 45 existing weapon patterns, crossbows and enemy responses | Test balance between mastered paths with human players |
| 18.6 Kingdom and siege | Six layout bonuses, garrison response and regional rewards | One optimized active defense won 12/12 scripted tests. Late difficulty remains open |
| 18.7 Variety | [Up to 24 recent trip records](../web/vale189.js#L3-L38) influence optional routes. Tracked objectives stay available | Fixed chapter simulation reached 27 of 36 possible places at chapter 10. This is one optional suggestion, separate from the entire list |
| 18.8 Music and town life | Original medieval tracks alternate. Wind, birds, tools, footsteps and handling sounds replace the speech loop | Two town pieces still repeat. Test fatigue and device audio routing |
| 18.9 Android QA | Packaged touch tests, save upgrade and release integrity | Physical performance, new player sessions and long-term enjoyment remain open |

## Evidence and corrections

- Built with `node tools/pack.cjs`, `./android/test.ps1`, `./android/build.ps1`, `./android/bundle.ps1 -CheckUniversal` and `./tools/stage-apk.ps1`. [Version, alignment, 228 APK assets and HTML comparison](evidence/18.9/package.txt). APK uses the existing test signer. The AAB is unsigned.
- `node tools/check91.cjs` ran on extracted assets. [Pilot A](evidence/18.9/a.csv) passed 24/25. A stamina assertion was ahead of the packaged code. Finished the second mark and checked the unlocked moves. A separate small-screen review caught artwork covering Journal tabs. Added a failing clipping test and fixed the overflow.
- [Full B](evidence/18.9/b.csv) passed 249/251. Updated the exact offline buffer test from 18 to 37 seconds for the new recording arrangement. Fixed the hidden charter control being last in the footer. Moved the selected control last and added a hit test. A real walk exposed the need for [a live Witness prompt](../web/tales189.js#L217-L231). Added field and safe-return assertions. [Affected suites C](evidence/18.9/c.csv) passed 26/26 on the rebuilt APK for a combined 251/251. The matrix uses the latest result per test and retains all earlier failures.
- [164 route layouts](evidence/18.9/route-matrix.txt), [80 landmark positions](evidence/18.9/landmarks.txt), [timed opening](evidence/18.9/timed.txt), [worker production](evidence/18.9/fieldwork.txt), [packaged touch walk via map pin](evidence/18.9/walk.txt) and [three linked 365-win simulations](evidence/18.9/linked.txt). The simulations check state transitions. The scripted mobile campaign uses accelerated progression. Neither establishes real play duration.
- On an isolated Android API 36 emulator with software rendering and no host audio, hired the sixth worker and collected the quilt clue in 17.9. Installed with `adb install -r`. Compared [workers before](evidence/18.9/oldHired.png) and [after](evidence/18.9/androidWork.png), [clue before](evidence/18.9/oldClue.png) and [after](evidence/18.9/androidClue.png). Followed [Active](evidence/18.9/androidTracked.png) to [Alderfall](evidence/18.9/androidMarker.png), took Broken Axle, [walked the road](evidence/18.9/androidWalk.png), checked [arrival](evidence/18.9/androidArrival.png), [joystick movement](evidence/18.9/androidMove.png) and opened the minimap. After a force-stop, [the restored field map](evidence/18.9/androidReload.png) retained both objectives and 5% exploration. [Installed APK digest](evidence/18.9/installed.txt).
- Run `node tools/audit189.cjs` from a checkout containing the artifacts to verify the published matrix, evidence and hashes.

## Outstanding acceptance work from 17.9

1. **Human discoverability.** Run with no coaching. Record wrong taps, recovery time and interventions for building a mill, assigning a worker, distinguishing the two wolf objectives, finding a crate, forming a district, recovering a pack, starting a charter and returning with evidence. Observe whether players mistake a local boss for a case requirement.
2. **Physical Android.** Test a dense town and multitouch placement for 15 minutes, riding for 10, fighting for 15 and siege and return for 10. Log frame-time percentiles, heat, battery, touch misses, audio interruption and headphone switching. Browser and emulator results cannot resolve these.
3. **200 active hours.** At 1, 10, 25, 50, 100 and 200 hours record the last meaningful new decision, repeated tasks, skipped sections, changed tactics and visible city outcomes. Exclude wait time, unattended automation and replay with unchanged decisions. [240 fixed-progression samples](evidence/18.9/diversity-final.txt) show no consecutive identical optional recommendations and twelve different places in each first twelve. A different destination alone does not count as unique gameplay. No human 200-hour result exists here.
4. **Publication.** Production accounts, cloud recovery, rights clearance, storefront signing, iOS and publication remain separate. No monetization was added.
