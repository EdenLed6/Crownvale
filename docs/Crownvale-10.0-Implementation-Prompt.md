# Crownvale 10.0 | Implementation prompt

**Use this brief to make one expedition worth taking, one decision worth remembering and one reason to come home obvious.** Implement and test the ten ranked changes below on a copy of the 9.1 baseline. The first playable proof is a short, comprehensible round trip. Expand only after a player can explain it without coaching.

This document is the execution brief for a future approved development pass. The evidence pack contains [measured controls and source findings](Crownvale-9.1-Critical-Audit.md), [16 game comparisons with video samples](Competitive-Research.md) and [nine papers on motivation and limits](Player-Psychology.md). Treat all proposed numbers below as pilot criteria. None are published industry norms or observed Crownvale retention.

## Product contract

You are the mobile gameplay, art, UX, audio, engineering and QA leads. Build an original medieval kingdom RPG. Make intentional play faster to understand, and let expertise reveal more choices. Use the references for general principles only. Reuse Crownvale's assets and rules where appropriate. Create original characters, scenes, sound and text for additions.

- Android first. Full offline play. A missed month costs nothing. No energy gates, expiring rewards, login streaks, obligatory tactics selection, daily chores, forced tutorials or purchase shortcuts.
- Keep town play and editing separate. A second finger on the town camera must never place or purchase. World owns travel. Keep the character moving on the map, with faster travel earned by exploration. Preserve original risk and time information.
- Keep the illustrated Journal independent. Show evidence and what counts. Leave location discovery, route selection, puzzle solutions and verdicts to the player. Never auto-open another management screen. Closing a sheet returns to its owner with focus, camera and selection intact.
- Keep a direct Craft button and a direct Research button in town. Stations retain their services. Hero owns equipment. An inventory item can explain its source without operating a workshop. Keep Auto Run and local Gather accessible in one tap.
- Treat the 320-hour target as a question. 320 active hours across 365 days averages about 52.6 minutes per day. Design for optional 5-minute stops, 15-minute trips and 45 to 60 minute sessions with several decisions. Never stretch a trip solely to hit that number.
- Preserve old saves and the private signer. Use local opt-in QA logs without names, free text or remote telemetry. Never publish to a store or overwrite the 9.1 evidence as part of prototyping.

## Priority and scope

| Rank | Player outcome | Risk if skipped | Relative effort | First proof |
|---|---|---|---|---|
| 01 | My thumb does what I expect | Accidental actions | Medium | Small-screen input test |
| 02 | I know what will count | Apparently wasted runs | Medium | Pack Leader versus Pale King |
| 03 | I know what Auto will do | Helplessness or perceived immunity | Medium | Live low-health handoff |
| 04 | I can learn the fight | Death feels arbitrary | Medium | Read and counter a pounce |
| 05 | I know why this place matters | Blind resource sweeps | Medium | One regional material loop |
| 06 | I can finish what I started | Lost crafting intent | Medium | Exact recipe after relaunch |
| 07 | Research changes my options | Identical-looking stat choices | Large | Two forks with playable effects |
| 08 | My layout changes production | Silent stalled town | Large | Orchard and first diversification |
| 09 | My verdict changes the world | Story evaporates on return | Large | Two playable aftermaths |
| 10 | I set my next goal | Repeated optimal route | Large | Voluntary replay after mastery |

Effort is comparative. Measure actual cost on the first slice. Ship no new permanent home buttons for these changes. All ten decisions below specify observable behavior.

## 01. Stabilize the controls before simplifying the art

**Evidence.** [Control measurements](Crownvale-9.1-Critical-Audit.md#where-the-touch-budget-goes), [Android targets](https://support.google.com/accessibility/android/answer/7101858?hl=en), [Apple game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls). Contrast Dead Cells' secondary buttons with Clash's deliberate corner priorities and Baldur's Gate 3's changing controller slots in the [comparison](Competitive-Research.md).

**Build.** Preserve the [town and field button roles](../web/game.js#L85-L118). In town, keep avatar plus eight stock totals at the top, the current task just below, Craft and Research above the existing five destinations. Keep World visually primary. Quiet secondary frames. Use a glyph plus a short verb for ambiguous actions. Treat [the whole stock block](../web/quests4.js#L20-L26) as one touch target. In its local Stores sheet let players inspect each material, unit, source and next use. Do not squeeze eight buttons between Hero and Settings. All visible material totals must match the ledger after a spend.

In the field, reserve the upper edge for health, objective, minimap, Return and Pause, respecting cutouts. Movement and actions occupy opposite thumb zones. Keep Dodge, Heal and equipped arts in stable slots. A contextual action changes icon and verb together. Freeze the target identity on press and check eligibility again on release. Preserve the [press-to-approach behavior](../web/game.js#L598-L615). Suppress a stale release after cancellation. Never convert a vanished attack target into an unsolicited purchase, loot action or exit.

**Interaction sketch, portrait.** This describes grouping. Measure the hit areas on hardware.

```text
Town                               Field
[Hero] [8 stocks] [Settings]       [HP] [brief goal] [Map]
[Build sawmill 0/1]                [Pause]           [Return]
           city                           terrain
[Craft]          [Research]        [Run] [Gather]     [Arts]
Build Journal World Hero Kingdom   [Move]       [Heal] [Act]
                                           [Dodge]
```

*Kingdom remains the fifth item on the same row. At narrow widths stack label under icon within each target. Keep the center of the scene clear and pressed feedback visible outside the thumb.*

**Acceptance.** Target effective 48 dp minimum for buttons on Android, with separate non-overlapping input bounds and sufficient gaps. Grow hit padding before enlarging art. Recheck 320 x 568, 360 x 780, 390 x 844 and a short landscape stress view, large text, left-hand, contrast and OS insets. Test tap, hold, slip outside, two fingers, cancellation, back and suspend. Require no unintended commits in 30 repetitions of each critical gesture per tested layout. Verify the four-art layout separately. A larger invisible hit area that steals another action fails.

## 02. Give each trip one objective and an honest result

**Evidence.** [Three copies of the opening goal](../qa/fresh91-destination-s.png), [goal eligibility](../web/quests4.js#L40-L69), [frontier return conditions](../web/campaign9.js#L122-L147). Genshin Impact's material tracking suggests how to give direction without exposing a hidden target.

**Build.** Derive a shared read-only objective description from actual predicates. Keep the identifiers of the goal, eligible mode, target, completion condition, settlement rule, progress before and after and reward type. Use it in the Journal, destination preview, HUD and return receipt. The existing settlement functions remain the only writers. Tracking changes emphasis. It must never be a new prerequisite for earning eligible evidence.

| Situation | Example text | Behavior |
|---|---|---|
| Correct trip | Pack Leader 0/1 · Clear for 1 steel | Show once on the sheet, keep Risk 1/5 and Travel 4s for the captured first run. Compute values at runtime. |
| Different tale tracked | Pale King · Different hunt | Keep Travel enabled. Show the local goal and one unmet condition. Never masquerade as a quest match. |
| Exploring | Brass key · Find the trail | Keep immediate action visible. Let the map show rooms explored and the parent objective. |
| Defeated after 7 rooms | Defeated · Pack Leader 0/1 | Use accurate delivered and recoverable amounts. |
| Evidence earned alive | Mill case · 1 new clue | Award even on an eligible early return. Show other progress in a folded receipt. |
| Objective secured | Pack Leader 1/1 · Steel +1 | Use the actual delta. Separate an outstanding chapter claim. Offer Return Home clearly after the sweep. |

When the sheet is open, suppress a matching footer. Restore it on dismiss. Keep the atlas camera and risk selection through Party, Back and resume. Label the [existing two-seat Saga roster](../web/sagas.js#L863-L873) “Saga party”. Show its scope, active bonuses and errands completed out of two. A locked ally explains recruitment inline instead of opening an errand list. Invite and Dismiss update the same sheet. Show Rewards as a source reference with unlock conditions. Never imply a Saga bonus applies to a normal hunt. Use a location hint plus an illustrated clue on demand. Avoid solution arrows, unexplored room titles and surprise redirects. On resume show one last action and one unresolved intention in the existing ribbon.

**Acceptance.** Test wrong dungeon four times, correct boss once, missed side goal, two concurrent goals, already paid goal, early exit, untracked evidence, defeat, full sweep and reload. Require accurate reason codes, exactly one payment and no false promise. In a first pilot, at least 8/10 new players should predict whether the selected trip advances their goal and explain a failed run unaided.

## 03. Make automation predictable and instantly reversible

**Evidence.** [Run](../web/journey41.js#L55-L104), [Gather](../web/gather.js#L107-L134), [safety pause](../web/path42.js#L41-L46), [9.1 damage evidence](../qa/Review-9.1.md#L5-L9). Compare Last Day on Earth, Diablo Immortal and Vampire Survivors in [field research](Competitive-Research.md).

**Build.** Keep two one-tap intents. Put a small room glyph on Gather and a path on Auto Run. While either runs, its button becomes Stop in exactly the same position. Dim its neighbor and leave a readable explanation of why switching requires stopping first. This costs one tap on an intentional switch. Measure it against accidental cancellation. Manual movement or a deliberate combat input transfers ownership immediately and executes that input once.

| State | Permitted | Boundary |
|---|---|---|
| Gather | Reachable, visible, safe supplies here | Stop when done, danger appears, a route fails or the player moves. No room transitions. |
| Auto Run | Normal attacks, ordinary loot and unlocked containers, legal passages between rooms | Hand off at manual rivals, consequential choices, required locks, protected low health or a blocked last route. Skip optional locks on a safe bypass. |
| Handoff | Preserve the camera and exact HP. Identify the target and reason next to the old mode button. | Use the existing paused decision for a boss or low HP. Keep routine stop reasons until the next intentional input. No lethal live ambiguity. |
| Interrupted | Cancel pending input and navigation on suspension. Save a consistent position. | Resume stationary. Never silently restart a fight or spend an item. |

For [graded locks](../web/legends.js#L57-L64), retain the manual dial. Separate angle selection from turning so a thumb never hides the moving pin. Test tactile resistance with audio and vibration off. Tighten the success angle at high difficulty while keeping the input area generous. Do not consume a pick on an interrupted gesture.

Preserve [ordinary track and rune collection](../web/journey41.js#L20-L23) where it involves no decision. Skip optional evidence on a safe bypass and mark only what has already been seen. [Direct detection](../web/journey41.js#L62-L67) and [entry through a doorway](../web/journey41.js#L103-L109) must both yield a safe, explicit handoff. Respect [existing caution, overrides and lock preferences](../web/path42.js#L10-L19). Check 35% and either side with protection on and off, including a low-tier frontier. Never require a preferences screen. Auto gets no free dodge, damage immunity, puzzle solution or automatic scarce-resource spend. Equipment can still win before an enemy connects. Replan on real obstruction with a bounded retry count. When no legal path remains, stop outside collision and show the last reachable landmark. Do not teleport through fog or walls.

**Acceptance.** Rerun all six weapon families across the existing 27-map fixture, paired same-hit damage comparisons, deliberate dodge, quick kill, route break, wall corners, a moving enemy, an empty room, last chest, boss and save recovery. A blocked route with a truthful reason is valid. Any endless chase, duplicate interaction, hit through a wall, missing health delta or stale movement fails. Test Auto and Assist separately.

## 04. Create a learnable moment of danger and a satisfying recovery

**Evidence.** [Existing rival moves](../web/boss41.js#L3-L8), [different reaction effects](../web/boss41.js#L129-L144), [the actual loss receipt](../qa/fresh91-end-s.png), [audio routing](../web/audio.js#L124-L145), [suspense and feedback research](Player-Psychology.md). Hades gives failure a next chapter. Dead Cells shows why reliable defensive controls matter even with assistance.

**Build.** Use one safe, skippable rehearsal of the Pack Leader lowering its shoulders and marking a lane. Preview Snare in its actual slot before damage can start. After Fight, the attack commits to a readable path. The player can leave the lane, dodge or time Snare and strike during recovery. Start with two test windows, 900 and 1,200 ms, in a controlled prototype. Test on a slow phone before choosing. The Pale King should teach a different response through its own cue and Decoy. Preserve assist settings and never fake a close result by secretly changing damage.

**Sound and motion.** Telegraph with posture, ground shape and a short distinct sound. Pair contact with immediate HP change. A deliberate counter gets a stronger accent and a brief optional vibration. Duck routine pickups during a warning. Trigger one distinct original resolution cue on the committed victory for the actual mission, including if untracked. Give an incidental clue a quieter accent. A pinned unrelated quest cannot suppress a win. A failed expedition gets a shorter low cue, the cause, recoverable losses and a single relevant tip. No overlapping fanfares, no light burst per coin. Respect mute, soft sound, reduced motion and vibration settings. Preserve the full information path with sound off.

**Acceptance.** Ask players to point out the danger, describe a loss and demonstrate another response on a second attempt. Track intentional counters, optional retries, informed retreats and deaths while hunting a control separately. Keep the change only when comprehension improves without increasing perceived unfairness. Test with no sound and on physical speakers, headphones and resume. One result must trigger at most one resolution cue across save and replay.

## 05. Replace indiscriminate sweeping with purposeful gathering

**Evidence.** [Timed base production](../web/rules.js#L168-L177), [steel](../web/rules.js#L69-L74), [ore and insight](../web/realm.js#L145-L154), [site conversions](../web/sites41.js#L80-L101). Combine the regional scarcity of Ikariam, the station-to-field link in Frostborn and the equipment effects in The Binding of Isaac. Review [curiosity and incentives](Player-Psychology.md#why-investigate-a-side-path-or-spend-scarce-materials).

**Build.** Use one material definition for icon, written label, unit, stock key, acquisition condition, expected amount and conversion. Render the same facts in stock, recipe, preview and receipt. Never use an iron-colored ingot to mean both ore and steel. Distinguish guaranteed clear rewards, optional discoveries and processing inputs with a consistent shape and short label. Unknown rooms stay hidden.

- Sawing and farming can cover basics. Show amount per five minutes and the three-interval cap for applicable producers. Test a level-two mill at 0, 5, 15 and 60 minutes for 0, 2, 6 and 6 wood before collection. A structure with a passive defense bonus instead says Permanent. A conditional district effect states its trigger.
- Prototype three local interactions. A bakery has a cooling rack and food, an apothecary has a distillation flask and a tonic, a quarry has worked stone and cracked supports. Retain one-tap pickup of mundane stock. A false tree inside a masonry vault fails art review.
- In the quarry, a player can shore up a shortcut or expose a guarded seam. Show the physical consequence before choosing. Use existing stone for ordinary pickups. Any rare ore on this route must use a disclosed qualifying challenge and a single settlement record. Do not also award the same ore through the standard payout.
- Leave optional discoveries off the critical path. Show a small goal delta when enough material has been secured. Keep exploring available. The best time to leave can be before a full sweep.

**Acceptance.** Enumerate visible resource promises against settlement for every destination, risk tier, conditional challenge and exit outcome. Spot-check ten in play including the opening steel reward, a trial, a failed seam, reload after pickup and a cleared revisit. Test winning, retreating and idle-only economies separately. An idle-only save cannot acquire newly added high-tier progression materials. Do not raise every price to correct one excess source.

## 06. Let players plan and complete a craft in one place

**Evidence.** [Requirements and costs](../web/hall.js#L263-L284), [favorite sorting](../web/hall.js#L306-L316), [session restoration](../web/hall.js#L344-L349), [hero comparison](../web/hero.js#L610-L626). Borrow the bounded transaction principle from Grim Soul and the visible combat identity of Albion Online.

**Build.** Keep the compact category list, search, Ready and favorites. Give a selected recipe a stable detail area with model, station, effect compared with the equipped item, required amounts, first blocker and one primary action. Reuse one recipe evaluator at every entry. A station opens its own filtered service. A global Craft action uses the same station checks in place. No jumps to Bag, Hero, Research or the map.

1. Distinguish a favorite from one optional active project. Stars keep multiple favorites. Pinning a project stores its exact recipe ID, tier and quantity outside [the existing building or study pin](../web/realm.js#L58-L62) and quest tracking. Keep the quest ribbon primary. Surface project progress within Craft and its receipt. A project cannot displace a tracked tale.
2. Render the exact favorite tier first within its existing group. Persist query, category, selection and scroll anchor on close even without an item tap. If Ready hides the selection, show a local explanation with Clear filter. No invisible global search state after reopening.
3. For a blocked craft, show the first unmet prerequisite and all costs. Give a source clue such as “Ore · Saga victories” where true. If the player opens World independently, highlight qualifying known regions without selecting one. On return, show the material delta and whether the project is ready.
4. For repeatable supplies offer 1, 5 and Max, bounded by actual cost, capacity and legal output. Recalculate on quantity change. Revalidate and commit inventory, output and XP together on confirmation. Closing a preview costs nothing. Keep unique equipment at one copy where required. A newly crafted piece can be previewed on the current hero, with equipping still owned by Hero.

**Acceptance.** Test the last affordable unit, insufficient station, changed costs, two rapid taps, OS interruption, favoriting a tier, invalid saved ID, full stock and equipping across every model view. One confirmation equals one transaction. Have 10 players return after a different activity. At least 8 should locate a specific favorited tier and explain its effect in 20 seconds without help. If the project adds confusion, preserve the exact-tier fix and test automatic last-selection recovery alone.

## 07. Make research forks lead to different actions

**Evidence.** [Named disciplines and fork math](../web/realm.js#L27-L49), [current restrictions](../web/realm.js#L103-L119), [study card and recipes](../web/domain-ui.js#L118-L136), [research map memory](../web/shell9.js#L69-L84). The audit found 16 of 24 paired forks share the same base stat and amount. Some players prefer a cost tradeoff. Test only two forks first.

**Build.** Keep six disciplines and the connected map. On entry center the last inspected node or active study. Highlight known links, usable alternatives and the first missing requirement with line pattern and icon as well as color. Tap a node to show an illustrated before/after, one short effect, cost and Discover or Pin. Show OR at a shared junction. Pinning never spends. Closing returns to town.

| Existing pair | Proposed left effect | Proposed right effect | What to observe |
|---|---|---|---|
| Earthworks / Arches | Shore up loose ground to retain an optional lower approach | Open a raised bypass above the same hazard | Does the player choose a different route when protecting a fragile load? |
| Axes / Waystones | Clear marked windfall for a short but exposed route | Recognize an old boundary stone that reveals a safer bend within explored terrain | Does a player change tools or route when wounded? |

Both routes remain solvable with neither node. With both known, preserve the decision at the obstacle. No compulsory specialization popup. The contextual action and an environmental silhouette should teach the interaction. Keep current base rewards, IDs, prices and valid prior research. Grant the new ability from known IDs without replaying payment or reward events.

**Acceptance.** For each pair run neither, left, right and both in old and fresh saves. Reach the shared child through either existing path. Validate the disabled reason, pinch versus spend, node restoration, cost charged once and the changed route. Ask players to explain the difference before buying. If they only remember the icon or the cheaper path, revise the encounter before rolling out more branches.

## 08. Make city design pay off visibly

**Evidence.** [District calculation](../web/wards7.js#L29-L44), [orders and commission](../web/kingdom9.js#L24-L42), [eligible vs blocked offer](../web/kingdom9.js#L79-L93), [Orchard analysis](Crownvale-9.1-Critical-Audit.md#a-concrete-economic-trap). Use terrain and proximity from Age of Empires Mobile, direct placement from Rise of Kingdoms and the visual priority of Build in Clash of Clans as reference points.

**Build.** Retain model thumbnails and a single editor tray for building, moving, rotating, painting, road and wall placement, gates and expansion. Show a translucent footprint and the actual adjacent home or route that changes output. Compute a before/after against a temporary town layout using the same rules as settlement. Do not mutate the save during drag.

- Preview “Meals 1 → 2 per qualifying return” only when the underlying computation supports it. If potential rises while effective production is zero, show the missing service instead. Distinguish a five-minute producer from a shipment triggered by a victory.
- Keep pending, blocked and ready states distinct. Preserve the existing capped +1 at 11/12. Preview the next pair of cargo needs after a simulated settlement. At the heir threshold show the heir requirement instead. For a single Orchard, disclose that the next pair needs Harbor or Watch in the first settlement after the initial Meals shipment in era zero. Never promise a guaranteed next sale.
- If trade stalls, show a small local explanation of which active starred trade and cargo would restore it. Test that transparency before introducing any fallback exchange. Preserve incentives to diversify.
- Show the outcome in normal town play through a worker trip, cart, active forge, open gate or lit window. Hide ambient traffic and foreground occluders in editing. Use a bounded number of actors and a reduced-motion equivalent.

**Acceptance.** Test a home exactly seven units away and slightly beyond, with and without supply, paused trade, occupied plots, a blocked gate, canceled expansion, road discontinuity, pinch release, moving the last workshop, 11/12 settlement and an heir with an inactive trade. Forecast and actual settlement must match for unchanged inputs. One transaction on confirmation, none on cancel. Ask players for the cause of zero output before offering help.

## 09. Turn an investigation into a changed place

**Evidence.** [The empty well](../web/mysteries7.js#L10-L12), [later settlement effects](../web/mysteries7.js#L123-L136), [separate frontier rulings](../web/campaign9.js#L89-L100), [evidence on attachment](Player-Psychology.md#what-makes-a-homecoming-matter). Draw on Hades' continuity after a run, Skyrim's tactile investigation and the multiple approaches of a tabletop adventure. Keep the existing river case and frontier case systems distinct.

**Build a complete playable example.** Extend The empty well. Preserve both [origin and destination variants](../web/mysteries7.js#L51-L56). Kit hears a voice beneath the dry well or Mara’s notes lead to an orphanage cellar. Use the existing decision between a refuge and a mill. On the approach, two independent clues can suggest the uphill pipe. One is a trail of damp flour sacks behind a shuttered kitchen. The other is a vibration in a pipe when a waterwheel turns. A player who skips the witness can still reason from the environment. Provide equivalent visible feedback to the sound cue. Offer a progressively clearer illustrated hint in the Journal without revealing the answer or opening a route.

| Decision | Next visit | City consequence | Later tradeoff |
|---|---|---|---|
| Open the refuge | A resident points out a safe cellar passage | A lit hostel and a visible arrival | A shorter escort route leaves the mill approach unguarded |
| Save the mill | A turning sluice exposes a crossing at low water | A flour cart travels to an existing destination | A supply route is open while a rescue takes the longer ridge |

Neither outcome may strand the player. Author both paths, including an accessible fallback if the city has no suitable site. Never overwrite a placed structure. Persist the verdict using the existing choice. Derive the visual from saved state. Separate one-time narrative rewards from repeatable simulation. Keep the clue and a recognizable aftermath visible after reload. A story clue is earned by investigating. Keep both added clues optional. Auto may bypass them safely. Preserve [the puzzle replay and solved-state rule](../web/mysteries7.js#L149-L163) for the verdict. Store optional evidence separately from puzzle moves.

**Acceptance.** Cover Kit and Mara, both sites and old in-progress saves. Play clue A first, clue B first, dialogue skipped, audio muted, early retreat, pre-verdict reload, both outcomes, old completed saves, repeated visits and an edited town. A second reviewer must be able to identify which verdict occurred from the returning route and town scene without reading a log. If the two trips use the same route and actions, the case fails even with different art.

## 10. Sustain a campaign through changes in strategy

**Evidence.** [Existing novelty bonus](../web/paths8.js#L42-L53), [weapon cap](../web/shell9.js#L30-L39), [regional selection](../web/campaign9.js#L108-L121), [synthetic history limits](Crownvale-9.1-Critical-Audit.md#a-concrete-economic-trap). See [the original longevity risks](Design-9.0.md#L13-L30) and [the motivation protocol](Player-Psychology.md#how-to-tell-interest-from-obligation).

**Build.** Track a short local history of the decisions offered and taken. For every repeatable expedition describe the main action, traversal problem, enemy response, optional cost and persistent outcome. A different title, seed, enemy skin, stat multiplier or material color alone does not count. Use that history to rank voluntary leads on the current map. Never lock a destination, invalidate a bookmark, hide a needed resource or penalize deliberate repetition.

Prototype three returns to the same valley. First, follow a physical clue with no combat requirement. Second, carry fragile cargo where a shortcut has a real cost. Third, defend the route created by an earlier ruling against a rival with an interruptible attack. Reuse terrain, change the best action. Offer a calm town project between peaks. After mastery, emphasize sidegrades, transformed routes, relationships and player-designed districts. No compulsory prestige reset or endless stat ladder.

| Active hour checkpoint | Hypothesis to test | Sign of failure |
|---|---|---|
| 1 | The player can fund one useful change and explain one threat | They follow badges or miss the difference between steel and ore |
| 10 | A chosen project changes the destination or tool | Every trip starts with the same unexamined Auto route |
| 30 | A trade or research decision changes movement through a familiar place | The only recalled difference is price |
| 60 | An investigation changes a later approach and the town | The player only remembers the XP |
| 100 | Two equipment styles and two town layouts remain useful | One setup dominates unrelated scenarios |
| 200 | A prior choice or self-set construction goal motivates an unprompted return | Play continues only to finish counters |
| 320 | The player can recall several distinct late decisions and has a personal next goal or satisfying ending | More time is spent repeating solved chores than making meaningful choices |

These are observation points, never unlock gates. The [current diary](../web/paths8.js#L96-L103) uses its own intervals. Preserve its old records. Record new study checkpoints separately. A deliberate ending is a valid outcome. Do not force another quest.

**Acceptance.** Create a ledger of authored encounters with actual tested duration, dependencies, possible decisions and distinct consequences. Budget content using observed active time, separating deliberate revisits from repeated chores. Flag three identical recommended decision sequences in a row when other eligible sequences exist. Test one chosen farming route stays accessible. Classify forced repeats, voluntary repeats and no-alternative cases separately. If distinct content runs out, publish the gap and add playable branches before extending prices, timers or ranks.

## Run the work in this order

**Round A, isolate usability.** Record the same starting state on 9.1 and the prototype. Implement 01 to 03 without changing payouts, enemy damage or drop rates. Parallel work can cover touch ownership, credit predicates and read-only source tables. Assign one owner for the HUD and one for settlement to avoid conflicting writers. Review any option that adds a tap or a persistent icon. Keep both shortcuts if a merged control tests worse.

**Round B, prove one connected session.** Add the first boss lesson, a local resource source, exact recipe restoration and one placement preview. Test from a real fresh start. Separately, use a disclosed midgame fixture for research forks, a charter and The empty well. Never pretend that all this content is available in the tutorial. Avoid changing prices during the feedback comparison.

| Example 50-minute playtest, access already earned | Intended player experience | Evidence to collect |
|---|---|---|
| Minute 0 to 4 | Recall a pinned workshop project. Decide between an easy supply trip and a difficult ore source. | First destination selected and predicted yield |
| 4 to 16 | Travel, gather safe stock and encounter the optional quarry seam. | Whether the player can explain the risk and take over |
| 16 to 22 | Beat, lose to or retreat from the guardian. | Cause of outcome and deliberate response |
| 22 to 30 | Check actual materials, make a useful tool if affordable and preview a town move. | Can the player point to one improvement? |
| 30 to 45 | Follow a witness through a changed location, or pursue a different self-chosen goal. | What changed the route and which clue mattered? |
| 45 to 50 | Return, pause safely or keep exploring. | Unprompted next goal, or a reason to stop |

The timings illustrate a possible session. A player can stop at any boundary. Do not give them this itinerary during an unmoderated test. Interrupt once on a later replay and check restoration without a new modal.

**Round C, prove consequences.** Author the second route of each research fork, both verdict aftermaths and the late valley variants. Have a reviewer play from old and new saves without the author narrating. Ask what the player would change next time. Cut any branch with identical inputs and outcomes before producing more cases. Keep the old diary labels and use separate study data for the new checkpoints.

**Round D, challenge longevity.** Compare the current selection logic with a history-aware recommendation across routes of equal expected value. Hold the available content constant. First establish whether players notice the tactical difference. Then test whether they elect to return in their own time. Only add content after identifying a repeated constraint such as every trip ending with the same response or a material obtained from one viable area.

## Data, save safety and QA contract

Use the [current save reader, backup and writer](../web/archive.js#L2-L78). Record a baseline fixture for a new player, a 9.1 trip with a key, wounded hero, spent stock, old verdict, pending cargo, favorites and full research. Exercise these as separate valid scenarios where they cannot coexist. Add a versioned optional extension with bounded size. Persist exact project ID, quantity, local catalog context, consequence flags that cannot be derived, and a short recent-decision list. Validate identifiers and numeric bounds, default missing fields and ignore stale presentation data. Never persist held pointers, a live automation command or payment authority in a preview. Do not pay historical events again on migration.

Test interrupted writes, full storage, a corrupt primary with a valid backup, two taps on confirm, load after confirmation, background mid-combat and app termination mid-trip. Require backup recovery without silent reset, no loss of valid inventory or equipped items, no change in earned verdicts and no frozen input on resume. Keep the original save and private signing key safe. Run upgrade tests on disposable profiles.

Use an explicit QA opt-in on development builds. Store event type, anonymous local session index, active elapsed time, surface, stable goal or offer ID, eligibility, selected action, outcome, stop reason, mode, before/after HP and relevant stock delta only where needed. Bound the log, allow deletion and export only with consent. Keep a separate measure of foreground Auto time. Distinguish reading or planning from background time. Manually validate the active clock against observations. No player identifiers or network calls.

| Question | Measurement and countercheck |
|---|---|
| Did the screen become easier? | For the same task, compare first wrong surface, successful completion without help, time and taps. Include abandoned attempts and accidental irreversible actions. Fewer taps with more mistakes fails. |
| Was combat exciting? | Ask for 1 to 5 ratings of tension, fairness, confusion and desire to retry separately, only after play. Compare with deliberate responses on attempt two. High tension plus low fairness triggers a redesign. No physiological adrenaline claim. |
| Did goals become legible? | Compare prediction with actual settlement. Count eligible completions, eligible early returns, wrong destinations, manual claims and under-credit separately. Inspect each discrepancy. |
| Is the economy driving decisions? | Measure active minutes to first useful craft, resource sources, time blocked, idle-only progress, cost paid and offers exhausted by trade mix. Compare fresh, specialist and diversified saves. |
| Is variety meaningful? | In the last ten trips per player, count unique sequences of objective, obstacle, chosen response and persistent outcome. Read the underlying actions. Separately report repeated recommendations, repeated voluntary selections, mandatory repeats and minutes spent in transit or passive automation. |
| Do players want to return? | Record opt-in follow-up after 7 and 30 days, separately from voluntary play. Use eligible participants as the denominator and report unknown outcomes, dropouts, reasons for stopping and perceived obligation. Testers attending a scheduled session do not count as spontaneous returns. |

**Human evidence.** Start with ten first-time players and a separate returning group. Include smaller phones, varied grip, left-handed players and sound-off use. Use different groups for first exposure or counterbalance later tasks with matched saves. Protect the first attempt from coaching. Treat 8/10 as a usability checkpoint with substantial uncertainty. Use observed baseline rates and a declared useful effect to size subsequent trials. No causal retention claim from a convenience sample. Pay for research participation independently of performance or continued play.

Track actual active hours longitudinally. Report people reaching each milestone, their unanswered prompts, session distribution, progress without Auto and late-game decisions in their own words. Seeded late saves, simulated victories and soak tests cover different risks. Keep them separate. A player who stops satisfied after 80 hours provides useful evidence even if the year target remains unmet. Report the longest observed span and the next gap. Never multiply map counts by an assumed run duration to certify 320 hours.

**Engineering checks.** Reproduce each confirmed defect with a failing regression first. Add tests for each new behavior, cancellation and stale state. Use the [9.1 test runner](../tools/check91.cjs#L1-L27) on a new staged copy of the candidate with Playwright configured. Run focused checks during development. Use the complete suite once on final staged assets and preserve the logs. Keep the release's [original reproduction steps](../qa/Review-9.1.md#L38-L62) separate from new outputs.

```powershell
node tools/check91.cjs combat91 engage91 route91 safety91 world91 kingdom91
node tests/linked-year7.cjs --combined9
node tests/perf28.cjs --soak
node tests/performance.cjs --benchmark
node tools/check91.cjs
```

On an entry-level and a mid-range physical Android phone, compare the same seed, save, brightness, battery mode and audio level in baseline and candidate builds. Exercise a 45 to 60 minute session with a dense city, forest ride, four equipped arts, boss effects, town editing, Craft scrolling and repeated returns. Log p50/p95 frame time, long stalls, memory, heat, crashes, gray flashes, camera jumps, model/ground alignment, simultaneous inputs, vibration and audio interruptions. Review spikes in the exact scene. Flag repeated p95 deterioration over 10% compared with matched baseline runs and investigate any hitch that hides a warning. Treat software-rendered numbers as diagnostic only. Verify cold start, offline installation and update over 9.1 with matching signer. Test Android Back on every sheet.

**Deliver after implementation.** Include the ten decisions with status and evidence, measured before/after screens, named failing and passing regressions, device details, sound-on observations, unresolved risks, bounded playtime claims and a separately versioned private candidate only after technical gates pass. Block on save loss, duplicate payouts, broken progression, stalls without recovery, automation immunity, uncontrolled lethal handoffs, accidental purchases or inaccessible essential actions. If a physical or longitudinal test is unavailable, label it unverified. Do not present a private candidate as a store release.
