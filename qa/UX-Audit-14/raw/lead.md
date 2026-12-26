# Crownvale 14.0 | Can I play without studying the interface?

**Decision requested before more development** - Put the next design pass into making actions predictable. Protect saves and irreversible choices first. Then test one continuous route from the sawmill to a first expedition and home, and a second from a threatened town to a successful defense. Preserve the existing systems and discovery.

**The strongest finding** - The game often names the destination, item or challenge but leaves the player to infer what a tap commits, what progress counts, or what will be lost. Defense shows this particularly well. Even someone who reads the whole board can choose between two identical prices with radically different consequences.

[Open the offline screenshot index](Gallery.html) | [Defense decision data](Defense-matrix.json) | [Defense checker](Defense-check.cjs)

## Reading order

1. [Start with the release risks](#risk) for progress loss, accidental spending and trust.
2. [Defense and Marches](#defense) has the complete walk-through, failure analysis and proposed interaction.
3. [First session and navigation](#first), [city and economy](#city), [companions and projects](#projects), [hero and crafting](#hero).
4. [World, travel, quests and investigations](#world), [field controls, auto, combat and returns](#field), [locks and puzzles](#puzzles).
5. [Settings, recovery and accessibility](#settings), [implementation order and human test protocol](#test), [coverage and limits](#scope).

**Evidence key** - Links such as {A01} open captures taken for this audit. Source references use the project root and 1-based lines. A screen observation is evidence of what was visible. A predicted confusion is a design judgment. Suggested labels, interactions, thresholds and UI examples are proposals. No game edits, save migration or release are part of this report.

**Severity** - P0 means stop release review for a risk of lost progress or an unsafe commitment. P1 means a likely wrong action, blocked goal or serious discovery problem. P2 means high friction or repeated doubt. P3 is polish. Triage below prioritizes actual consequences over visual severity. The detailed sections distinguish repeatable defects from choices that may be intentional.

<a id="risk"></a>
## 1. What I would fix first

| Priority | What happened or what the player sees | Recommended first change and proof |
|---|---|---|
| P0 - save integrity | {H45} {H46} Salvaging an unworn masterwork can leave a reference to a missing item. An isolated load recovered older progress. [web/hero.js:234] [web/wards7.js:21] [web/archive.js:17] [web/archive.js:40] | Block this salvage until the mastery lifecycle and old saves are reconciled. Test later earnings, process restart, export and restore. Never silently substitute a different town. See Hero for reproduction. |
| P0 - district replacement | {C51} Resettle can replace an established settlement with one family and zero stars. [web/wards7.js:51] | Preview the exact family, stars, supply and cost changes, default to cancel, then require explicit replacement. Test the saved town on both paths. |
| P0 - inheritance commitment | {C49} {C50} A choice can consume the 12 growth needed to name an heir even when the benefit's trade condition is unmet. [web/kingdom9.js:38] | Before spending, show active now versus dormant and why. Block an unusable choice by default or explicitly offer a deferred benefit. Verify a qualified and unqualified heir. Treat as a design risk even if intentional. |
| P1 - wrong transaction | {H36} {H38} The selected work and the apparent main Forge target can disagree. {D27} {D28} The player gives away what the trading partner calls its shortage. | Bind the button, cost and result to one item or trade. The target and exact outgoing amount must remain visible at press time. |
| P1 - wrong journey | {W41} {F01} {F08} The same place supports different missions. {W23} {W44} Similar investigations. See World for specific credit and travel spending rules. | Show the tracked objective's qualifying mark, cost of setting out and first credit condition together. Leave clue locations undisclosed. |
| P1 - strategic confusion | {D05} {D20} Defense conflates city placement, raid protection and a formation puzzle. {F04} {F20} Auto behavior changes by context. | Teach by preview and a reversible first move. Keep the mode, risk and result in view. Test prediction before tapping. |

**What is working** - The illustrated Journal, touchable town, side-by-side item models, map-based travel, short directional Search feedback and loss recovery give the player things to recognize. The Defense grid has few controls and a real tactical consequence. Keep those.

**What is working only halfway** - Color and icons reduce reading until one mark represents several things. Details panels keep the screen calm until the action or its price is inside a different scroll area. A tracked story gives direction until a same-named destination fails to count.

**The counterargument worth keeping** - Some uncertainty is the fun. Hide the culprit, the route through fog, the best formation and the profitable long-term build. Expose which mission is being played, how a move works, what it costs and whether a reward is banked. A universal hint arrow, automatic optimal moves or another tutorial page would take away discovery and still leave the transaction problems.

<a id="defense"></a>
## 2. Defense and Marches | The player is solving three different problems

**What this mode actually does.** The player can earn a one-use protection for a border town by surviving a sequence of waves. Home buildings can supply initial protection for individual lanes. The formation survives between turns, so today's safest arrangement can put tomorrow's counter out of reach. A protected town and a protected lane are different things. The hero's field health is separate. [web/siege14.js:20] [web/siege14.js:41] [web/siege14.js:76] [web/council13.js:81]

| Find the battle | Decide what to move | Two identical costs |
|---|---|---|
| !{D03} | !{D06} | !{D20} |

### 2.1 Discovery, stakes and the political map

| ID | Evidence and predicted failure | Proposed change | Acceptance check |
|---|---|---|---|
| D-01 P1 | {A02} {D01} {D02} Marches sits below the upgrades list. Finish chapter 2 becomes Raise our banner. Neither label identifies the defense activity. [web/works13.js:95] [web/council13.js:207] | Rename the existing entry **Border towns** with a small shield and unlock note. Show the town and shield event on that entry once available. Use **Join the border towns**. | From Kingdom a newcomer finds defense without trying Build, walls or the army screen. Locked state names the unlock milestone. |
| D-02 P1 | {D03} {D25} {D26} The initial tab is Trade. Defend is after the trade and seals instructions and below the first view at 320 x 568. [web/council13.js:237] [web/council13.js:239] | Put the selected town and a shield action immediately under the map. Fold commercial detail under Trade. No extra dashboard. | On the shorter phone the selected place, defense state and action are visible together without scrolling. |
| D-03 P1 | {D27} The forecast says Myr attacks Rookfell on the next win but the selected town is Elmholt and the action is Defend Antler Ford. The player could protect the wrong place. [web/council13.js:191] [web/siege14.js:101] | Draw a single incoming line to Rookfell. Label the action **Defend Elmholt**. Keep Antler Ford as the scenario subtitle. When the user touches the alert, select that town within the map. | Point to the threatened town and the town an immediate press would protect. They need not match. |
| D-04 P1 | {D05} {D12} The board offers cover before the town is owned. Only an attack on a player-held town consumes its stored block. A second scenario can store another. [web/siege14.js:90] [web/council13.js:79] | Give each town a visible count of raid blocks. Use **Stored until you own Elmholt** or **Blocks the next raid**. Show the decrement on the map after a qualifying raid. | Win while unowned, claim, take a raid, take another. The badge updates once per consumed block and never implies ownership. |
| D-05 P1 | {D03} {D27} {D28} Shortage and Export are from the partner's perspective. Observed food 100 to 86 and timber 54 to 64. The toast only credited wood. [web/council13.js:122] [web/council13.js:210] | **Give 14 food → Get 10 timber**. Show stock after exchange and a single shared trade token above all towns. | Player predicts both balances and understands why a second town has no trade. |
| D-06 P1 | {D14} {D29} {D30} One seal, food, current stock and ownership are scattered. A dim Capture becomes a live spend. [web/council13.js:100] [web/council13.js:137] | Put **Need 1 seal** at the point of refusal, and **Claim for 1 seal + 11 food** when funded. Show the two starting guards as a separate outcome where applicable. | Differentiate no seals, insufficient food and legal claim without a trial tap. |
| D-07 P2 | {D15} {D26} Send envoy +2 trust (3) gives no noun for the 3. Guard, town rank, seals, disputes and peace compete. [web/council13.js:225] | Show **3 orders left** by the envoy, a relation meter on that faction, and one nearest treaty condition. Retain peace requirements in expandable detail. | First envoy visibly spends an order and changes trust. Ally and already-spent states explain what changed. |
| D-08 P1 | {D30} {D31} {D32} Permanent is well placed on confirmation. The next view can put Rank 3, Keep 3 and a missing material next to a 1/3 settlement. [web/council13.js:202] [web/council13.js:219] | Keep the branch preview. Show **Town 1 → 2** with just its blockers. Move rank-three quest to the next node. A shield icon needs a number and the word Guard here. | A player can name the permanent tradeoff and immediate blocker before paying. |
| D-09 P2 | {D26} {D28} A new road is not a new town. The most recent three credited routes are excluded from advancing the March economy. [web/council13.js:66] [web/council13.js:76] | Add a tiny seal badge to eligible departures and a dim recent badge to repeats. Show **Trade restored** on the relevant return. | Alternate a repeated win and eligible win. Only the eligible trip promises trade renewal. |

### 2.2 The battle itself

| ID | Evidence and predicted failure | Proposed change | Acceptance check |
|---|---|---|---|
| D-10 P1 | {D05} {D23} Open looks like an action. Facing North suggests rotating a structure. Coverage actually uses position relative to Highkeep, direction of attack and a gate connected on opposite sides. A second defense in the same lane cannot add a second point. [web/siege14.js:20] | Three shaded sectors over a little home plan oriented to the incoming attack. Show **Unprotected**, **Tower +1**, **Gate +1**. Highlight a contributing tile and show why an isolated gate is inactive. Preview the same arcs in Build. | Rotate a building, move it behind Highkeep, place a second on the same side, connect a gate. The preview must match the deployed cover in all four directions. |
| D-11 P1 | {D06} {D24} A heart reads as hero HP. A shield +1 sits on a troop even though protection belongs to the lane. [web/siege14.js:46] [web/siege14.js:82] | Replace the heart with four wall segments. Anchor shields on lane floors. Show the first unblocked hit breaking a wall segment and absorbed hits cracking a shield. | Swapping a shielded unit keeps the shield in its column. Player can tell hero health is unaffected. |
| D-12 P1 | {D06} The top labeled row is Next. The larger unlabeled one is current. Dots look interactive. The Horse counter uses a wolf while Riders use horse heraldry. [web/siege14.js:18] [web/siege14.js:110] [web/siege14.js:137] | Label **Now** at the attack line. Put **Next** behind it in muted relief, and draw a clear empty lane. Use a lance rider for friendly cavalry and consistent team silhouettes. Connect counter pairs directly across the lane. | Ask which enemy attacks first and who stops it. No consultation of a separate legend. |
| D-13 P1 | {D06} {D09} {D10} Swap left and right each mean swapping a particular adjacent pair. The action resolves immediately. [web/siege14.js:41] [web/siege14.js:85] | Put swap arrows between the two affected allies, preview on tap or drag, and one **Resolve wave** button. Hold means keep the formation. Allow reverting a preview for free. Optional fast play after mastery. | Select and reverse a pair, see zero HP change until commit, resolve once even with a double tap. |
| D-14 P1 | {D20} {D21} Safe and damage totals only describe this turn. The chosen formation will persist. [web/siege14.js:143] | Show impact by lane, the resulting allies and the next attackers lined up above them. Label **No hit this wave**. Preserve the tactical choice. | Predict which units will oppose the next wave for both tied moves below. No winning-path marker. |
| D-15 P1 | {D16} {D17} {D18} Close, Back and Withdraw have different stakes. Resume Antler Ford sits under Saltwick even though it concerns Elmholt. [web/siege14.js:87] [web/siege14.js:100] | Separate a persistent **Resume Elmholt 2/4** strip from the selected town. Use **Save and close** versus **Abandon attempt**. | Close, change town, reload and resume. Town, formation, remaining cover and HP match. Only explicit abandonment clears. |
| D-16 P1 | {D19} {D22} Generic advice to preview the next wave arrives after defeat. It does not identify the lane that broke. {D11} {D12} {D13} Second attack increases from four to seven waves. [web/siege14.js:130] | Show the final hit on the old board, then a single cause such as **Right lane took 2** when true. Offer a replay of the last move in training. Present **Hard defense · 7 waves** and **Practice · no reward** with persistent earned XP. | A failed player can state one change for retry. After a win, they can tell practice from a fresh reward. |
| D-17 P1 | {D07} {D08} On the short landscape test the card had 300 usable pixels and 549 pixels of content. All three moves started at y=374, outside the 320-pixel viewport. | If this layout is reachable, use a compact two-column board with a fixed action edge. Prioritize the short portrait device. | Keep threat, own row, HP and commit visible at once. Test actual supported rotations, large text and insets. |

### 2.3 Why a better explanation alone will fail

I enumerated legal move prefixes using the actual turn functions. At Antler Ford with no cover, choose **Swap right** on wave one, the button marked Safe. The second wave starts at 4 HP. Here is every possible next action. {D06} {D20}

| Wave two | Price shown | HP after | Winning continuations through waves 3 and 4 |
|---|---:|---:|---:|
| Swap left | 2 | 2 | 2 |
| Hold | 3 | 1 | 1 |
| Swap right | 2 | 2 | 0 |

In {D21} the player still has 2 HP after the second right swap. Every remaining route loses. {D22} shows one such defeat. Even the expensive Hold retains a way out. A winning comparison follows Hold, left, Hold, left in {D06} {D09} {D10} {D11} {D12}. Do not teach players to choose green every time.

| Scenario | Waves | All full-length inputs | Winning with no cover | Winning with all lanes covered | Open positions with a cheapest losing choice and a viable alternative |
|---|---:|---:|---:|---:|---:|
$DEFENSE_TABLE

**10 of 12** scenarios have at least one such decision without cover. Counts refer to reachable input histories, including different histories reaching equivalent states. A loss ends a branch early. Denominators show the full three-choice input space. These are not human win rates. The protected condition is a rule comparison, not a claim that every town layout is attainable. [web/siege14.js:46] [web/siege14.js:51]

**Proposed first defense, all on the same board**

1. The town model lights one incoming lane. A ghost preview swaps two adjacent defenders once. No dialogue.
2. Allow a wrong preview. The enemy's path runs through the gap to one wall segment. The finger can try another pair without spending a turn.
3. On commit, keep figures in their new places and move the forecast into the Now row. Use a still before/after change for reduced motion.
4. On the next wave remove the ghost. Keep the preview, and let the player discover the strategy. End with an Elmholt shield moving onto the town, marked stored or active.
5. Test this before changing HP or waves. If players can explain the system and still lose without learning, try one optional rewind in training. Keep hard boards intact.

**Reproduce from the project root** using Node, with the report folder substituted for REPORT. No player data is required.

~~~powershell
node "REPORT/Defense-check.cjs" web/siege14.js
~~~

