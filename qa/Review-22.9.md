# Crownvale 22.9 | Learn by playing

Android playtest, code 46. [APK](../Crownvale-22.9.apk) · [ZIP](../Crownvale-22.9-Android.zip) · [SHA-256](checksums229.txt) · [Test matrix](checks229.csv)

## Start here

1. Tap the [Windmill](evidence/22.9/town-home.png), then the empty baker slot. The mill produces food every five minutes on its own. Assigning a baker adds food when you win an expedition. Minus frees that worker again.
2. Tap [Highkeep](evidence/22.9/keepDoor.png) and choose Defend Highkeep. Follow the red routes. Post the guards, start the drill and watch the next direction. Rally moves the squad. A volley needs a target. Try defending close to the keep when riders approach.
3. In Craft, tap the illustrated [Smithy](evidence/22.9/town-forge360.png). In Research, tap the [Academy requirement](evidence/22.9/town-academy360.png). Both show the building, cost and requirements. Back preserves the selected recipe or study.
4. On the world map [Briarwood](evidence/22.9/finalBriar.png) has distinct story and combat controls. The lantern starts the inn investigation. The dungeon button starts Pack Leader. When the hunt is available it has its own objective and credit indicators.

## Audit and implementation

[Design standard](../docs/Design-2.2.md#L3-L12). A player should learn the ordinary actions by looking and trying. Adventure solutions stay hidden. This release prioritizes existing player paths. It retains the original progression, costs, paid and unpaid materials, queue rules and save format.

| Area | Point of confusion | Change and verification |
| --- | --- | --- |
| 22.0 Town | Work was several taps away from an empty site. | A contextual first assignment appears near the Windmill on suitable screens. It clears after assigning and hides in edit mode, on zoom or rotation, or when crowded. Tap the roof directly at any time. [Visibility logic](../web/town229.js#L131-L151) |
| 22.1 Workers | Hiring, posting and project crews looked interchangeable. | [Worker review](work229.md). Shows free hands, housing, Highkeep limits, filled and empty places, and assignment effects. One-tap release. A reachable worker walks between doorsteps after leaving management. [Animation](../web/town229.js#L72-L129) |
| 22.2 Buildings | A project speed multiplier gave little sense of time saved. | [Upgrade crew](evidence/22.9/work-compact.png) previews the remaining time with another worker. Upgrade prerequisites and the current shortfall stay together. |
| 22.3 Production | Timed income and expedition rewards could be mistaken for one another. | [Storage and bonus](evidence/22.9/finalStaff.png) have separate controls and units. The [roster](evidence/22.9/crewOverview.png) reflects changes at the workplace. |
| 22.4 Defense | Players had to find the defense board and infer where to position soldiers. | [Defense review](guard229.md). Direct practice from Highkeep. Incoming paths, suggested post, coverage, contextual targets, repair availability and cause of breach. Separate formation preview before resolving a wave. |
| 22.5 Equipment | The equipped weapon and its slot were hard to identify. | [Hero](../web/town229.js#L64-L70) names the weapon and invites a slot tap. Existing preview, comparison and drag controls remain. |
| Craft and Research | A lock could send the player searching through menus. | Building previews show the model, category, amounts, material sources, time and blockers without purchases. Back and close restore context. [Preview](../web/town229.js#L5-L45) |
| 22.6 Map and Journal | Trips to the same place could advance different objectives. | [World and controls review](field229.md). Separate story entrance, objective-specific departure labels and progress credit. No solution links in the journal. |
| 22.7 Action and puzzles | Collection interrupts, practice, rewards and legal moves were ambiguous. | [Field controls](evidence/22.9/field-controls.png), [practice](evidence/22.9/field-practice.png), [lock](evidence/22.9/field-lock.png) and [puzzle progress](evidence/22.9/field-puzzle.png). State feedback and recovery cues preserve the puzzles themselves. |
| 22.8 Consistency | Too many affordances competed on the home screen. | Retained the existing dock. Crew portrait, time and resource cues, situational shield, local previews and on-map feedback. No forced introduction or new top-level menu. |

### Remaining usability risks

- The three staffing professions are bakers, sawyers and masons. Additional crew controls cover projects and council assignments. Workers remain interchangeable. A profession can be shared across duplicate buildings. Blocking the walking route suppresses the decorative walk, without undoing an assignment.
- Training moves a squad. Individual tower garrisons are outside this version. The approach is a forecast and can change as an obstacle falls. The drill is optional.
- Existing endgame politics, guild chains, companion choices, editor, settings and older minigames retain much of their prior layout. They have regression coverage of varying depth. There is no claim of a fresh manual walkthrough of every late-game combination. The highest remaining risk is still understanding several simultaneous goals.
- Test without coaching. Give players a fresh save and ask them to identify a building's purpose in three seconds, staff it in at most three taps, distinguish passive harvest from a victory bonus, recognize the direction of danger and infer lock controls in five seconds. Ask them to free a worker, explain why an upgrade is blocked and choose the correct wolf mission. Record hesitation, wrong taps and requests for help before revealing any instruction. These are targets. Human comprehension is unmeasured.

## 22.9 QA evidence

### Manual Android play

- On an isolated Android 36 emulator with software graphics and audio disabled, I installed 21.9, [hired the sixth worker](evidence/22.9/oldHired.png) and [collected the quilt clue](evidence/22.9/oldClue.png). I upgraded in place to B. [Six idle workers and four gold](evidence/22.9/newHome.png) remained.
- I tapped the Windmill cue and [empty slot](evidence/22.9/millSlots.png), saw [one baker and five idle](evidence/22.9/baker.png) and confirmed the [overview](evidence/22.9/crewOverview.png). B's original cue position is superseded by C.
- I entered the [drill](evidence/22.9/drill.png), used [Post here](evidence/22.9/posted.png), rallied, fired volleys and saw [the next routes](evidence/22.9/fight2.png). On wave three, riders broke through with my squad far away. The [loss card](evidence/22.9/endDrill.png) identified the attack, direction and counter. I retried with the guards closer to the keep. [Third wave](evidence/22.9/retryLast.png) and [13 defeated](evidence/22.9/retryResult.png). The final win dialog was not captured. After upgrade and restart the [completed practice state](evidence/22.9/keepAfter.png) persisted. The [drill flag](../web/front16.js#L96-L103) is granted on victory.
- I installed C over B, [verified the baker and stored food](evidence/22.9/finalStaff.png), [released the baker](evidence/22.9/freeAgain.png), assigned again, checked the [quilt clue](evidence/22.9/finalClue.png) and the [updated destination](evidence/22.9/finalBriar.png). A force stop and [cold launch](evidence/22.9/cold.png) kept five idle and 25 food. [Installed digests and crash buffer](evidence/22.9/installed.txt).

### Packaged checks

- [Pilot](evidence/22.9/a.csv). 24 of 24 passed. A narrow Work label clipped in a visual review. It now has a dedicated text column. The final cue was added after this run.
- [Full suite B](evidence/22.9/b.csv). `node tools/check91.cjs` passed 272 of 274. The first baker cue covered a cottage roof and reused the Windmill menu selector. A distinct control now uses a lower anchor and checks nearby roofs and camera state. [Regression](../tests/town229.cjs#L14-L27).
- [Final C](evidence/22.9/c.csv). 32 of 32 passed including both failures. `node tools/check91.cjs city151 city15-ui town229 fieldguide4 work229 guard229 field229 hall21 kingdom9 menus25 front16 hero15-ui research31-ui craft31 bench14 economy10 phone8 hero-ui gear4 atlas175 journal161 trips17 regalia13 atelier12 layout city27 city25 touch-city gestures27 focus17 workforce161 jobs16`. [Combined matrix](checks229.csv) records the latest result for all 274 entries. [Packaging](evidence/22.9/package.txt) checked 261 assets and standalone HTML. Certificates matched 21.9. ZIP payload matched the test-signed APK. The AAB is unsigned. Run `node tools/audit229.cjs` to verify records and hashes.
- B also covered [offline Classic victory and reload](evidence/22.9/b-run91-0.log.txt), [timed construction](evidence/22.9/timed.txt), [48 defense replays](evidence/22.9/defense.txt), [36 siege fixtures](evidence/22.9/siege.txt), [worker payout](evidence/22.9/fieldwork.txt), [walking](evidence/22.9/walk.txt), [80 touch targets](evidence/22.9/landmarks.txt), [164 routes](evidence/22.9/route-matrix.txt), [music rotation](evidence/22.9/listen.txt) and [meter](evidence/22.9/meter.txt).

### Carryover

Physical Android heat, battery, speaker mix, touch ergonomics, screen cutouts and sustained performance remain open. A concurrent browser run showed a [forest p95 interval of 69.3 ms](evidence/22.9/b-run91-4.log.txt). [Three simulated campaigns](evidence/22.9/linked.txt) and [240 suggestions](evidence/22.9/diversity.txt) do not validate 200 enjoyable hours. Classify voluntary choices, repetition and confusion at 1, 10, 25, 50, 100 and 200 active hours. The scripted Classic path took 275.1 seconds. Content expansion is deferred in favor of usability.

[Local accounts](evidence/22.9/accounts.txt), [recovery](evidence/22.9/roundtrip.txt), [iOS staging](evidence/22.9/ios.txt) and [Swift syntax](evidence/22.9/apple.txt) passed their limited checks. Production accounts, commercial rights and privacy clearance, store signing, submission and native iOS testing remain open. Monetization stays deferred.
