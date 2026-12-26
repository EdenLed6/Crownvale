# Crownvale 5.0 | Private Android review

**Decision.** This build can be tested in place over the previous private Android version. The 320-hour target remains unvalidated. Story outcomes and strategies can converge. Manual real-time retention, physical devices and store publication are separate gates.

## Where to play

| Starting point | New decision | Implementation |
|---|---|---|
| World > Tales, then Quests > Personal stories | Resolve an investigation, revisit the family in later eras, choose who to support. Kit's first verdict changes aid for a refuge or school. | [21 scenes](../web/stories5.js#L3), [7 puzzle rules](../web/stories5.js#L63), [verdict guards](../web/stories5.js#L135), [court votes](../web/campaign5.js#L77), [finale](../web/sagas.js#L785) |
| Bag > Choose a calling | Each of three kits can specialize in two paths after the fifth royal chapter. Change paths in town without paying. Wear one of six earned heirlooms. | [Eight eras, ten paths, six items](../web/campaign5.js#L3), [appearance](../web/gear4.js#L15), [kit editor](../web/campaign5.js#L90) |
| World > Frontiers | A surface win records the site. Seasonal conditions change after three wins. Finish local activities and win to set up shelter, a watchpost or smithy. | [Seasons and project receipt](../web/seasons5.js#L21), [region tests](seasons5-review.md) |
| Quests > Activities | Track 6 witness puzzle types, 7 story rules and 8 field activities. Each field task awards up to 3 stars. Risk 5 requires completing both local objectives to earn the third star. | [Grading](../web/fieldbook5.js#L23), [optional recommendations](../web/fieldbook5.js#L55), [recent exclusions](../web/echo43.js#L293) |
| Highkeep > Charters > Border council | Three neighboring courts contest six holdings. Trade, gather intelligence, negotiate or fight. Decide which of eight local services to support. | [Court progression](../web/realms5.js#L129), [orders](../web/realms5.js#L161), [council findings](realms5-review.md) |
| Plan in the field | Six situational orders. Combine oil and a trap, interrupt a pack, brace facing an attack or charge outdoors. | [Order rules](../web/battle5.js#L33), [mobile controls](../web/battle5.js#L164), [effects](../web/battle5.js#L240) |

## What the review changed

- A shared global replay function broke story input. A search of legal moves also found an impossible defense. Separate implementations and reachable defenses now pass all 42 prior-outcome scenarios. That tests the immediate prior decision for each scene, not every full campaign history.
- Two planned puzzles reused old reasoning. Ring transfer and convoy handling replace these. Clip the illustration to keep table legs out of the story text. [Scene](stories5-story.png) and [verdict](stories5-verdict.png).
- The first offer policy repeated the same activity pair in all three locations in 6 of 1,460 simulated selections. The revised ranking preserves the prior job and last-four-place exclusions while favoring unrepresented activities. Three surface offers now cover 4 types on 42 turns, 5 on 891 and 6 on 527. These are observed counts for four deterministic policies. [Results](apk50.log). The test supplies completions, not actual player behavior. The [journal](fieldbook5-log.png) counts distinct rules, not 21 entirely separate game modes.
- Initial integration exposed council intel validation, hidden Bag buttons, station ownership and health bar overlap at 480x270. Fixed validation, moved the kit commands into the existing hero namespace, rendered controls only while expanded and moved the tactics button at short heights. Fixed overlapping enemy labels and refreshed the mirror when an heirloom changes. No reduction of older test requirements. [Initial issues](run50-b.log) and [landscape](run50-c.log).
- The five new source groups are optional on old saves. A malformed campaign book collection could throw during import. Guarded era reads and added a regression using a clean chapter 10 save.

## Android walkthrough

With airplane mode on, ran `adb -s emulator-5584 install -r .\Crownvale.apk` over code 21, then `adb -s emulator-5584 shell am start -W -n games.crownvale.realm/.RealmActivity`. [Upgrade and installed hash](install50-final.log).

- [4.3](upgrade50-legacy.png) to [5.0](upgrade50-after.png) retained Copper Galleries, ore 0/3, 4% mapped, Wood First and the Sky watch side trail. Compared visible state, not byte-identical screens.
- Closed the map, walked with the joystick, opened [Tactics](android50-orders.png), placed a [snare](android50-trap.png), confirmed return, saw [6% mapped](android50-home.png). Used the QA kingdom.
- Selected [Ranger](android50-ranger.png), ran `adb -s emulator-5584 shell am force-stop games.crownvale.realm`, started the activity cold and checked [Ranger in Kit 1](android50-persisted.png).
- Opened [Frontiers](android50-lands2.png), chose [Mirewatch](android50-preview.png), walked the [road](android50-walk.png) and chose to climb a [fallen oak](android50-outside.png). The [field](android50-field.png) showed the advertised risk, 135 of 143 health after the 8 HP cost and the correct objective. Started [Auto Run](android50-auto.png). Some very short injected taps needed repeating on the loaded emulator. Check response latency on a handset.

- [Auto Run defeat](android50-autoprogress.png) at 20% mapped, level 5, risk 2, Nimble Mud Gullet dealt the last 30 damage. Recovered to [town](android50-recovery.png). The default is Fight on. For a more cautious trip, open the expedition map, expand Auto Run and toggle Fight on to Pause at 35% ([path42.js:15](../web/path42.js#L15), [check](../web/path42.js#L37)). A single defeat cannot establish the overall loss rate. No matching application crash in `adb -s emulator-5584 logcat -d -b crash`.

## Reproduction and outcome

PowerShell 7 at repository root. `. ./tools/node.ps1`, `$exe = Find-CrownvaleNode`, `$env:NODE_PATH = Join-Path (Split-Path (Split-Path $exe)) 'node_modules'`. After `& $exe tools/pack.cjs` produced crownvale-2efdedd6915b, the node list from [verify.ps1](../verify.ps1#L11) was split into four workers, using `& $exe tests/NAME.cjs` and `& $exe tests/variety.cjs --touch`. Every web JS file also passed `& $exe --check $file.FullName`. [Group A](run50-finala.log), [B](run50-finalb.log), [C](run50-finalc.log), [D](run50-finald.log).

| Check | Observation |
|---|---|
| `& $exe tests/mobile.cjs` | Ten opening chapters in an accelerated 266.5 seconds, 28 dodge taps, persisted victory. Test duration is unrelated to human pacing. |
| `& $exe tests/stories5.cjs --shots`, `& $exe tests/campaign5.cjs --shots`, `& $exe tests/fieldbook5.cjs --shots`, `& $exe tests/echo43.cjs --shots` | [Chromium with CROWNVALE_QA_INDEX set to extracted APK assets/index.html](apk50.log). Checked reload during a puzzle, both outcomes, earning rules, 45 path pairs, distinct portraits and mesh colors, 6 heirlooms and offer rotation. |
| `& $exe tests/seasons5.cjs`, `& $exe tests/routes43.cjs` | 800 layouts, 200 winter crossings, 720 boards, 120 returns. An independent 1,920 selections covered all 20 places and 8 detour objectives. Some checks teleport to objectives and supply a victory. |
| `& $exe tests/realms5.cjs`, `& $exe tests/battle5.cjs` | 1,200 turns, 16 territory patterns, 83 captures, four council layouts. Tactical actions, mount, persistence and ten layouts. [Negotiation](realms5-court.png), [needs](realms5-homes.png), [wolf](battle5-pack.png). |
| `& $exe tests/gather32.cjs`, `& $exe tests/session24.cjs` | 688 sampled gathering routes without a block. Interrupted inputs, construction restore, danger and 14 field layouts. |
| `& $exe tests/audio28.cjs`, `& $exe tests/sound42.cjs` | Failure handling, four loop boundaries, 25 scene choices, stereo output, mute and background recovery. Android emulator ran with audio off. No Android listening test. |
| `& ./android/test.ps1`, `& ./android/build.ps1`, `& ./android/bundle.ps1 -CheckUniversal` | [Smoke](smoke50.log), [build](build50.log). Code 22, target 36, 113 matching assets, no requested permissions, v2 and v3 signatures, alignment and universal APK conversion. Java deprecated API warning remains. |
| `& $exe tests/ios43.cjs`, `& $exe store/capture5.cjs` | [iOS source and simulated lifecycle](ios50.log), 98 resources, 12 embedded clips. [Eight staged Android store images](../store/v50/). No native iOS compilation. |

Installed APK SHA-256 `07C94C18B0B141B0E3452938344B9B17D601962B9CAC24C348B26A680C3C1745`.


**Final suite.** 148 distinct script passes against the 148 entries in verify.ps1. No failures in the four final logs. A direct code review covered the new systems and integration points. This is not a fresh line-by-line audit of all historical source.

**Performance.** Ran `& $exe tests/performance.cjs --benchmark` after the four test workers and Android emulator had stopped. [5.0 output](benchmark50.log) and [4.3 reference](benchmark43.log). The browser used SwiftShader. Observed p95 frame times in ms for 4.3 to 5.0 were town 24.1 to 22.7, capital 22.4 to 22.1, forest 30.0 to 26.5, dungeon 22.5 to 22.0, saver 28.7 to 28.6. Tracked GPU resource growth was zero in all five scenes. Single runs do not demonstrate a sustained speedup or resolve phone-specific artifacts.

## The 320-hour question

The strongest new reason to return is the connection between decisions. For example, Kit's school helps at home and affects the reward for completing a surface project. A prior region can also change hands. Strong alliances may eventually stabilize the map. The short stories share rules, choices can reconverge and efficient play may exhaust the strategic decisions early. There are eight milestone eras, with the first three transitions after two, five and ten royal chapters. Their availability does not depend on elapsed time.

The practical test is whether players still want to revisit a known place when they are free to go elsewhere. Use the [blank local diary](Playtest-5.0.csv) and [planned checkpoints](../docs/Design-5.0.md). Compare voluntary replays with repetition required for progression. Test the early risk-2 map with and without the low-health pause. Compare manual combat with Auto Run and see whether a new player can explain the loss. If late play converges on a single strategy, add difficult choices with different consequences before raising costs.

Outstanding work requires physical phone tests for sustained riding, heat, sound balance, touch latency and accessibility, human longitudinal play, Apple hardware, publisher credentials and store review. The APK uses the project's existing test signer. The Play bundle is unsigned. [Release checklist](../docs/RELEASE.md).

