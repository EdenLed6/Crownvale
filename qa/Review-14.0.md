# Crownvale 14.0 | Android playtest and acceptance review

**Private offline update, version code 32.** Install over the previous private build. Keep a copy of the existing save in Settings > Save transfer & recovery. The signing identity and package stay the same. Preserve the installed app if Android ever reports an update problem. The versioned APK and ZIP are on D: because space on the system volume became scarce. [Delivery paths and SHA256](delivery14.log) · [Installed APK](installed14.log) · [209 results](checks14.csv) · [Asset validation](release14/stagerelease.log)

The baseline remains [the 53-request register](../docs/Crownvale-Requests-and-200-Unique-Hours.md). This report records the changes against it. There was no planned deletion of a mode, quest, item, upgrade, save or route. No global changes to resource prices, level limits or chapter prerequisites were made to reach a duration number. Existing characters, command paths and saves were exercised through regressions. Absolute equivalence for every possible save remains unverified.

## Where to play

| What to try | What to look for |
|---|---|
| Kingdom | Choose Buildings, Districts or Professions above the list. Compare the miniature, current output, next output and lock together. Open Companions from the bottom, then press Android Back. The same category and filter should return. [Before](cv13-hall.png) · [After](release14/cv14-final-hall.png) · [Return to Locked](release14/cv14-final-back.png) |
| Kingdom > Great works > Hartwalk | Track it and look at World > Find. On the surface of Alderfall, the beacons and the antler thief have independent outcomes. Check the conditions before leaving. [Destination](cv14-destination.png) · [Plan secured with hunt unfinished](hall14-return.png) |
| World > Frontiers > Alderfall | Look on the field map for An empty pillow. Follow the bearing to the Red Inn. Walk close and use Enter. The independent Journal > Roadside mysteries keeps the clues. [At the door](release14/cv14-redinn.png) · [Mira](release14/cv14-mira.png) · [After restarting](release14/cv14-journal-kept.png) |
| Kingdom > Marches | After finishing chapter 2, raise the banner. Pick a town, scroll to Defend and deploy. Compare this wave with the next one before swapping two neighboring units or holding. Towers and gates joined on opposite sides in the attack direction provide cover. First wins bank protection for that town. [Battle](siege14-start.png) · [Rules](../web/siege14.js#L20) |
| Craft and Research | Search by study or item. Compare a missing workshop and study requirement, then look for the matching recipe on the network. [Craft](bench14-craft.png) · [Study](bench14-recipe.png) |
| Frontier combat | Read the foe's charge and the marked ground, move or dodge before impact. Auto remains interruptible. A pause at unsafe terrain can require manual scouting. [Combat report](foes14-review.md) |

## Three packaged rounds

1. **Pilot.** Upgraded the dedicated offline Android 36 emulator from the installed private 9.1 profile through 13.0 to the pilot. [13.0](cv14-baseline.png) and [14.0](cv14-update.png) show the same level, Chapter 2 and balances. Manually selected Kingdom, tracked Hartwalk, used Android Back, selected Find and Alderfall, walked on the world map and moved with the field joystick. Two of 27 selected checks failed. The investigation summary collided with the older archive selector. A nested scrolling list lost its 280-pixel position when returning from a building. Separated the archive styles and restored scrolling to the original card.
2. **Integrated build.** Both pilot failures passed after correction. The first 209-test run found two further problems. A sticky footer intercepted a building on 320-pixel screens. A save carrying inactive investigation markers without newer terrain metadata was rejected. Moved the footer into a separate grid row owned by the dialog and allowed only inert legacy reservations with no reward, puzzle or aid. Added a negative check against fake settlement. Simplified the battle controls and added heraldry after reviewing the small-screen shots. A separate timed [opening route](release14/walk14.log) on this build completed in 332.8 seconds with 27 dodges. This was scripted, including known solutions.
3. **Delivery build.** Rebuilt and compared all 184 packaged assets. Installed over the active expedition in airplane mode and pulled the installed base APK back for a SHA256 comparison. [Resumed in Alderfall](release14/cv14-final.png). Walked around blocked trees to enter the inn, started the case, checked both clue bearings, crossed a hazard, ran Auto to collect timber, then left early. [Exit](release14/cv14-leaving.png) · [Saved case, unfinished hunt, five timber](release14/cv14-receipt.png). Verified the Locked filter after Companions and Android Back. Force-stopped and relaunched, saw [53 timber](release14/cv14-cold.png) and the [saved investigation](release14/cv14-journal-kept.png). The emulator was disposable. No player's device or save was modified.

**Parallel work.** Three specialist agents across two delegation rounds covered map and workshop usability, authored investigations, enemy variety and combat. The lead handled Kingdom, navigation, return outcomes, city defense, integration, manual Android play, acceptance runs and packaging.

## Request coverage

| Original IDs | Current evidence and unresolved work |
|---|---|
| P01 to P06 | Offline connected kingdom and player agency preserved. Four authored investigations cross 20 places. Building placement now affects a defensive battle. Calendar deadlines and monetary incentives remain excluded. Enjoyment and the duration target are open. |
| C01 to C06 | Existing editing and ownership preserved. Updated comparison cards and directional defense based on towers and linked gates. [Placement logic](../web/siege14.js#L20) and [raid settlement](../web/council13.js#L81). These are turn-based formations. Direct command of an army moving through the 3D streets and fully autonomous rulers are still extensions. |
| C07 to C09 | Time or passive effect and the next value are visible in the [list](../web/hall14.js#L2), with full effects, costs and requirements retained in the building. [166 station views](release14/run91-4.log#L191). The integrated and final opening scripts still used only three building upgrades before chapter 10. Experienced players can bypass research in the opening. The full economy across unaided builder, combat and collector routes remains open. |
| U01 to U04 | [Kingdom arrangement](../web/hall14.js#L10), [navigation history](../web/domain-ui.js#L238), [filter and category checks](release14/run91-0.log#L31). The hero and stock HUD remain available. The names and relative importance of several older progress tracks still need unaided comprehension study. |
| U05 to U09 | [Workshop discovery](../web/hall.js#L274) and [recipe labels](../web/domain-ui.js#L123). [Bench test](bench14-bench14.log) includes real study and craft actions. [Craft regression](release14/run91-3.log#L231) includes 179 recipes. Existing equipment models and authoring paths retained. All family silhouettes, mount and portrait parity and distinguishing Household, lead and party benefits at a glance still need independent review. |
| W01 to W04, W06 to W09 | [World review](way14-review.md) covers restored map state, pinned goals, risk exclusions and material forecasts. The 20 regions now have additional physical evidence sites and local consequences. Reused geometry and route templates remain. The update does not replace every dungeon with a handcrafted space. |
| W05, F02 to F04 | [Combat evidence](foes14-review.md). 50 distinguishable regular geometry signatures per region across shared base species and attack families. Rotated patrol slots improve exposure. [162 routes](release14/run91-2.log#L243) recorded 373 incoming hits, 85 stress defeats, four safe stops and no recorded faults. [Manual versus Auto damage](release14/run91-1.log#L324). Geometry counts cannot establish 50 independent AI designs. One later contract took 54 attacks compared with 14 early, a repetition risk. |
| Q01 to Q05 | [Four books](../web/tales14.js#L4), [investigation report](tales14-review.md) and [five touch chapters](release14/run91-3.log#L415). 400 staged case outcomes, 80 movement traces and five puzzle rules. The [additional timed browser trace](tales14-walk.log) covered witnesses and verdict. Existing journal and lock mechanics retained. New evidence can compete with an existing service, enemy or urgent objective. |
| F01, F05, F06 | [Exit decisions](../web/hall14.js#L33) and [settlement](../web/game.js#L269) separate objectives. Saved case information is visible on return. The exit preview does not enumerate every saved journal clue. Pale King, mounted travel, flicker and ending regressions are included in the [suite](checks14.csv). Physical-device frame pacing and perception of sound, combat and vibration remain open. |
| R01 to R04 | Signed APK, ZIP, packaged regression runs, manual emulator controls, update, restore and stress tests below. The former historical source reviews were not repeated line by line across all versions. There is no claim that every generated state is bug-free. |
| R05 to R08 | [Private build and store holds](#release). Monetization remains deferred. |
| R09 | The ten earlier recommendations remain mapped in the [original audit](../docs/Crownvale-Requests-and-200-Unique-Hours.md#ten). This pass covers control layouts, trip predictions, Auto, danger, gathering, Craft, Research, city consequences, investigation and variety. Human acceptance thresholds remain separate. |

## The 200-hour question

**Unknown.** No verified total for distinct human play is available. The player previously tested versions on a physical phone. That feedback is the reason for the UX corrections. Neither those earlier reports nor an automated test can provide a duration figure for this version.

| Experience | Genuine difference worth testing | Repetition excluded from the count |
|---|---|---|
| The child of the red inn, The ship that came ashore, Paws under the ice and Coin of two kings | Reason about two witnesses, solve the mechanism and choose which assistance arrives in a later place. Discover a changed service or a visible banner. | Shared puzzle procedures, the return walk, alternative endings unseen on this save and imported fixture outcomes. |
| Twelve city defenses | Choose a formation while anticipating the next attack. Test whether a differently placed linked gate saves the exposed approach. The [battle test](release14/run91-3.log#L425) verifies a winning and losing path for all twelve, banked rewards and reload. | Exhaustive simulated moves, replaying a solved sequence or adding another identical wall. |
| Regional combat | Learning a different safe line, timing or attack response. | Extra health, swapped colors, repeated safe actions, automatic cleanup and the same solution on a new seed. |
| Kingdom, Craft and Research | Discovering a consequential new chain of dependencies, a strategy or a new layout. | Locating hidden options, repeating purchases or waiting for batches. |

The [final opening test](release14/run91-0.log#L23) reached Chapter 10 with three upgrades and zero discoveries, then tested one discovery. It accelerates travel. The separate timed run uses an earlier integrated build. Neither measures the rest of the campaign. The immediate design risk is that people can finish the introduction before discovering why to develop their city. There is no new mandatory chapter lock.

**Operational measurement.** The [external counter](../tools/novelty14.cjs) takes an anonymous, chronological JSON array for one continuous kingdom. Use absolute seconds on the observation timeline. Each interval needs route, start, end and kind. Discovery, decision, mastery or creation also require a distinct event ID, change and evidence. Count only human observations with source set to human and reviewed set to true. Other activity kinds are familiar, grind, retry, navigation, travel, idle or uncertain. The tool rejects overlapping time, duplicate novelty claims and mixed routes. It cannot independently judge the meaning of a choice. No analytics were added to the game. Run the [observation rounds](../docs/Crownvale-Requests-and-200-Unique-Hours.md#plan) with consenting players, retain voluntary repeats separately, include players who leave, and never pool routes to reach 720,000 seconds.

<a id="release"></a>
## Release evidence and limits

| Check | Result |
|---|---|
| Build | [14.0 code 32](release14/buildrelease.log), SDK 26 to target 36, no manifest permissions, private signing identity, v2/v3, verified alignment. The archive holds one APK whose digest matches the device. |
| Browser performance | [Isolated SwiftShader benchmark](release14/isolated14.log) p95 town 27.9 ms, developed capital 22.0 ms, forest 28.3 ms and dungeon 22.1 ms. [Concurrent run](release14/benchmark14.log) forest p95 was 36.5 ms. [180-cycle soak](release14/soak14.log) began and ended at 47 geometries, two textures, 13 programs, 240 materials and five models. |
| Timing and sound | The [earlier timed trace](release14/walk14.jsonl) recorded 19 gaps over 100 ms for menus, one for building and one for a dungeon. Intermittent rendering makes these different from input latency. [16 audio clips](release14/audio14.log) passed signal checks. No claim of listening quality, battery, heat or real-phone smoothness. |
| Local data | [Android policy checks](release14/android14.log), [12 local account tests](release14/local14.log), [guest conflict and cold restore](release14/guest14.log). No sign-in provider, hosted accounts, live sync or production security certification. |
| Distribution | [Repeat smoke packaging](release14/smoke14.log), [unsigned AAB and universal check](release14/bundle14.log), [iOS preparation](release14/ios14.log). No iOS compilation, store submission or approval. |
| Rights | [Inventory](release14/rights14-inventory.json) matches 15 local recordings and three notices. The weather effects have a known separate [source](../tools/weather13.cjs#L1) and verified digest. [Publisher, title and provenance holds](../docs/Rights-12.0.md#L13) remain. No assertion of legal clearance. |

### Reproduction

The packaged suite ran from the extracted release and used Playwright from the existing local Node installation. The browser QA directory is on D:. Preserve that directory for the final verifier. The separate normal-time trace used the previous extraction in qa14/final14. Delivery is qa14/release.

~~~powershell
$qa = 'D:\CrownvaleQA-Android\temp\qa14'
$env:NODE_PATH = Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'
node tools/novelty14.cjs --test
node tools/release14.cjs "$qa/release"
~~~

These verify the measurement rules and archived release respectively. For a fresh comparison use a new staging directory. Rebuilding locally requires the original private keystore.

~~~powershell
node tools/pack.cjs
./android/build.ps1
./tools/stage-apk.ps1 -Destination "$qa/new-stage"
Push-Location "$qa/new-stage"
node tools/check91.cjs
node tests/perf28.cjs --soak
node tests/performance.cjs --benchmark
node tools/output10.cjs
Pop-Location
./android/test.ps1
./android/bundle.ps1 -CheckUniversal
node tools/android12.cjs
node --test accounts12/kingdoms.test.cjs
node accounts12/roundtrip.cjs "$qa/new-stage/web/index.html"
node ios/prepare.cjs
~~~

[Final verifier output](verified14.log) · [Measurement self-test](novelty14.log)
