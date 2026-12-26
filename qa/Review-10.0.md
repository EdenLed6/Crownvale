# Crownvale 10.0 | Android playtest

Private build 28, API 26 minimum, API 36 target. [APK](../Crownvale-10.0.apk) or [ZIP containing the same APK](../Crownvale-10.0-Android.zip). Install over 9.1. Keep the existing app data. The [certificate](signer10.log) matches 9.1. The APK has no requested permissions. The Play bundle is unsigned. This is a private playtest, with physical and human validation still open.

APK SHA-256 `5B594BB814CAEE41B0731B0A02FE008D4AF3CF7A7AE4FC1167441A5B3725191A`

## What to try

Build a sawmill and claim Timber for the Crown. Try Gather at the start of Briarwood. If nothing is known, use Auto Run to follow the trail. Move the stick to take over. At the Pack Leader, watch the pounce, use Snare when it lights, then strike. Try retreating on another run. In Craft, pin an iron ingot and compare the material cost with what Briarwood actually awards.

## Decisions against the [approved brief](../docs/Crownvale-10.0-Implementation-Prompt.md)

| # | Playable change and boundary | Check or example |
|---|---|---|
| 1 | [Stores](../web/quests4.js#L20) groups eight counts. A press is tied to the [original target and action](../web/game.js#L594). [Small screens](../web/crown10.css#L31) use alternate layouts. | [Android town](cv10-cleanDelivery.png), [four arts on both sides](../tests/roundtrip10.cjs#L43). Effective physical touch size still needs measurement. |
| 2 | [Trip intent](../web/crown10.js#L3) distinguishes the selected objective from what this destination can pay. [Return](../web/crown10.js#L32) compares progress even if tracking changed. | [Preview](cv10-finalBrief.png), [tracked travel](cv10-finalWalk.png), [Pale King regression](../tests/returns10.cjs#L17). |
| 3 | [Gather](../web/gather.js#L112) stays local. Auto Run travels and fights, with a visible Stop. [Supply detours](../web/lands42.js#L91) leave the crossing choice open during movement. | [No known stock](cv10-local.png), [Auto](cv10-reAuto.png), [stick override](cv10-interrupted.png). No immunity during Auto. |
| 4 | [Wolf rehearsal](../web/battle10.js#L69) pauses for Fight or Retreat. Pounce and the Pale King variant have visual cues. [Wall checks](../web/battle10.js#L5) block hits and guide approaches. [Audio](../web/audio.js#L139) guards duplicate win cues. | [Handoff](cv10-secondBoss.png), [counter](duel10-counter.png), [defeat](cv10-secondTry.png), [scrolled receipt](cv10-lossScrolled.png). |
| 5 | [Quarry](../web/routes10.js#L3) offers camp or a guarded ore seam. [Ore](../web/routes10.js#L42) requires an eligible clear with the guard dead, a living return and no prior payment. Existing [local finds](../web/sites41.js#L80) remain. | [Choice](cv10-choice.png), [Briarwood steel](cv10-finalBrief.png). The rare payoff is specific to Frostmere. |
| 6 | [Batch quotes](../web/economy10.js#L41) check materials, output capacity and station. [Pinned project](../web/economy10.js#L80) restores the recipe and shows missing ingredients. | [Android pin after restart](cv10-persisted.png), [batch](econ10batch.png), [tests](../tests/economy10.cjs#L1). |
| 7 | [Earthworks and Arches, Axes and Waystones](../web/routes10.js#L14) offer different paths. Both known still leaves a choice. Neither is required. These two pairs are the playable prototypes. | [Masonry on Android](cv10-fork.png), [branch checks](../tests/branches10.cjs#L1). |
| 8 | [Placement preview](../web/economy10.js#L183) compares output and nearby homes before committing. [Cargo](../web/economy10.js#L235) depends on town conditions. | [Editor before](cv10-newBuild.png), [after at the same density](cv10-deliveryBuild.png). The later save already owns one mill. |
| 9 | [The Empty Well](../web/story10.js#L32) extends an existing case into exploration, delivery and defense. [Village](../web/story10.js#L200) and [site animation](../web/story10.js#L315) reflect the verdict. | [Journal](cv10-notes1.png), [first town](cv10-town1.png), [alternate town](cv10-town2.png), [touch tests](../tests/story10-ui.cjs#L1). |
| 10 | [Ten recent frontier outcomes](../web/crown10.js#L45) influence optional leads for known areas. [A local playtest log](../web/crown10.js#L95) is opt-in, session-only, capped at 240 events. | [100 recommendation steps](../tests/returns10.cjs#L26) test changing traversal with alternatives. This is a frontier heuristic. It does not measure every offer, voluntary repeat or episode of boredom. |

## Manual Android passes

Android 16 x86_64, 720 x 1560, software graphics, airplane mode, emulator audio off. Direct taps, swipe, hold, Back, restart and screenshot inspection. These were agent-operated, without a recruited player. [Final installed digest and device](device10.log).

- Original profile. Installed 9.1, built, claimed, then installed successive 10.0 APKs with `adb install -r Crownvale.apk`. Compare [old save](cv10-upgradeSource.png) to [first upgrade](cv10-restored.png). Level 2, sawmill and 37/30/28/19 survived. [Final town](cv10-deliveryTown.png) retains progress after two more runs.
- First run. [Auto 113](cv10-liveAuto.png), [99](cv10-liveHit.png), [85](cv10-auto2.png), [boss](cv10-bossPhone.png). A missed counter led to defeat. On the second, [Party](cv10-finalParty.png) returned by Android Back to [the same atlas](cv10-finalBack.png). Rode to Briarwood. A stick swipe stopped Auto. Background, force-stop and restart restored [room 2](cv10-coldRetained.png) paused. On resuming Auto, HP reached [71](cv10-finalEncounter.png). The second loss explained the attack and the recovery location.
- Second profile. At 440 dpi the build controls overlapped. Rechecked the corrected layout on the final installed bytes. Third profile. Installed the same package into empty app storage offline at 320 dpi. [Build](cv10-realBuild.png), [preview](cv10-realGhost.png), [placed](cv10-realBuilt.png), [reward](cv10-realReward.png), [next objective](cv10-realChapter2.png). 54 timber and 36 stone became 30 and 24, then 37 and 30 after the 45 XP claim.
- The cold-load splash lasted several seconds under heavy parallel load. The emulator reported WebView cache and seed warnings and a Three.js deprecation. No game crash was found in the inspected Android crash buffer. Do not infer device load time or frame rate from concurrent emulation.

## Encounter ledger

| Tested route | Dependency and distinct decision | Measured evidence |
|---|---|---|
| Sawmill to Chapter 2 | Fresh save. Choose site, commit, claim. | 38 seconds from Build to claim input on the final emulator, including screenshot and operator time. Six taps. |
| Briarwood | Chapter 2. Take control or let Auto reach the boss. Counter, evade or retreat. | Seven rooms. Two manual Android losses. A separate browser fixture won with 2 HP. No reliable human duration. |
| Frostmere | Reach the hoist. Trade a safe camp for risk, or use learned paths. | 128 branch cases across both maps, including conditional ore. No human timing. |
| The Empty Well | Existing case and verdict. Follow damp sacks or pipe vibration, carry two sacks or spend one on the gate, then interrupt the rival. | [Delivery](../web/story10.js#L69) gives 12 or 24 XP. [Defense](../web/story10.js#L117) gives 32 XP. Two verdicts, 48 generated routes tested with fixtures. No human timing. |

The changed locations are a reason to revisit. The strongest remaining risk is that a good Auto route still makes a familiar outing passive. Preserve voluntary farming. Test whether players independently switch approaches before increasing costs or adding destinations.

## Regression history

- [First wide run](checks10-staged/run91.csv) caught hero-ui, briefs25, gestures27 and research31-ui. The corrections separate Heal and arts, defer playtest controls until expanded, reject invalid or consumed pointer release and give a short landscape map side-mounted zoom controls.
- [Focused rerun](checks10-gold/retry91.csv) recovered all four and caught sagas-ui. [Party](../web/sagas.js#L878) now preserves a Region return only inside the Saga flow. [Integrated run](checks10-final10/run91.csv) passed all 184.
- [Scaled-screen iteration](checks10-release10/run91.csv) exposed city25 at 512 x 256 and a seed-dependent gather32 speed change. The portrait layout had made a landscape tray taller. [Focused fix](checks10-ship10/retry91.csv) passed. A supply detour through a randomized gate could consume the single speed choice. [Deterministic test](../tests/gather32.cjs#L91) now checks ordinary Gather pace and the intentional 15 percent bonus separately.
- Other regressions include a held action changing as tide fell, tracking switching before credit, lost trip history after restart and through-wall hits. See [roundtrip10](../tests/roundtrip10.cjs#L15), [returns10](../tests/returns10.cjs#L10), [battle10-wall](../tests/battle10-wall.cjs#L1). Final [184 individual results](checks10.csv) contain no failed entries. [Delivery hashes](delivery10.log) cover both files.

## Reproduction

PowerShell with Android SDK 36, Java, Node, Playwright on NODE_PATH and Chrome. Use an unused staging directory. The staging script extracts packaged assets and checks the standalone file. The optional output probe was added separately to the staged tools.

```powershell
node tools/pack.cjs
./android/build.ps1
./tools/stage-apk.ps1 -Destination "$qa/candidate10"
./android/test.ps1
./android/bundle.ps1 -CheckUniversal
Copy-Item tools/output10.cjs "$qa/candidate10/tools"
Set-Location "$qa/candidate10"
node tools/check91.cjs
node tests/linked-year7.cjs --combined9
node tests/perf28.cjs --soak
node tests/performance.cjs --benchmark
node tools/output10.cjs
```

- [Build](build10.log), [reproducibility](smoke10.log), [universal APK from bundle](bundle10.log). V2 and V3 verified, 157 matching assets. ZIP contains exactly one APK. Installed, extracted and versioned payload hashes match.
- [Campaign simulation](linked10.log) passed three 365-win histories, 72 cases, 123 deaths and 1,095 save validations. [180 cycles](soak10.log) yielded no stale drags or page errors and consistent sampled counts of 47 geometries, two textures, 13 programs, 238 materials and five models.
- [Chrome SwiftShader](benchmark10.log) frame time p50 / p95 in ms. Town 24.8 / 27.5, capital 20.9 / 24.2, forest 28.9 / 31.2, dungeon 20.7 / 22.7, saver 27.8 / 28.9. Zero idle resource growth in all five samples. Forest is the first scene to profile on hardware. These figures are diagnostic and include no matched physical 9.1 comparison.
- [Post-limiter output probe](output10.log) loaded 16 buffers. Sampled peaks during the first second of triumph, lament and coronation were 0.061, 0.117 and 0.096. This checks score selection and nonzero mixed output. It cannot establish perceived balance or clarity through phone speakers. The Android emulator was muted.

## Remaining evidence before public release

1. On entry and mid-tier physical devices compare 9.1 and 10.0 with matched brightness, power, save and volume for 45 to 60 minutes. Check forest riding, town edits, four arts, p95, gray flashes, heat, haptics, audio interruption, touch targets and Android Back across every sheet. Revisit a repeated p95 regression above 10 percent. Android Back was sampled, not exhaustively tested by hand.
2. Observe ten uncoached first-time players and a separate returning group. Ask where ore comes from and how to counter a pounce. Count mistaken spends, first-attempt successes, mistaken destination choices and voluntary returns. Record whether visible labels actually reduce confusion.
3. Follow active play at 1, 10, 30, 60, 100, 200 and 320 hours. Record the next chosen action, reasons for repeats, forced repeats, meaningful alternatives, exits and dropouts. No participant reached a measured checkpoint in this QA. Keep the duration of unmeasured branches unknown. A year of serialized wins does not validate a year of enjoyment.
4. Preserve the existing private signer. A public Play release still needs release credentials, device gates and store review. No publication or iOS device validation was performed.

