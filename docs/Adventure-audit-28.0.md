# Crownvale 28.0 | Adventure audit

The useful question is what a player actually has to do before they can return home. A different name, stronger foe, colour, prize, map seed or room count alone earns no credit for variety in this review.

## Findings by activity

The baseline below is version 27.0 at `fee4939`. Source links stay pinned to that version so the old requirements remain reproducible.

| Activity | Observable action and completion | Where play can converge |
| --- | --- | --- |
| [Royal chapters](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/rules.js#L37-L48) | Build, forge and solve two locations, interleaved with the pack leader and Orrek fights. | The sequence already alternates city and field play. Preserve that contrast. |
| [Pale King](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/legends.js#L25-L39) | Follow tracks, use a key and defeat a named wolf for a permanent first-win benefit. | A first-time player may reasonably expect the pack leader at Briarwood to count. A named hunt needs a clear identity before departure. |
| [Full regional expeditions](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/sagas.js#L709-L734) | Track, rescue, survey and escort errands open the route into the lair. The [completion check](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/sagas.js#L477-L489) requires the final floor, the lair and no living enemies in that room. | The field objective becomes an intermediate step. Finishing an escort feels like returning to the boss routine. |
| [Short missions](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/regional270.js#L257-L289) | Choose actions on an illustrated board. A successful sequence can settle the same book entry as an expedition. | Fifteen rules share a familiar input pattern. The recent-history rule prevents immediate reuse but cannot make a repeated solution surprising. |
| [Field orders](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/jobs41.js#L36-L80) | Reach a kill count, uncover fog, find keys or chests, scout rooms, clear a lair or deliver inventory. | A larger quota or a costlier delivery does little to change the action. These suit optional errands. |
| [Trials and oaths](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/map270.js#L74-L88) | Early goals award XP. Higher stars in 27.0 returned to a full seven-room clear and oaths kept special conditions. | A shared destination is useful. The same clearing route with a numerical modifier is weak differentiation. |
| [Investigations](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/quests4.js#L265-L319) | Collect six clues in two illustrated places, make a deduction and commit a decision. The Empty Bed also has a [linked trail](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/mystery270.js#L42-L54). | The Empty Bed has choices, but the wheel route and tent signal have fixed answers. Discovering these once is more valuable than repeating them for rewards. |
| [Witnesses](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/tales189.js#L214-L248) | Pick a lead, fulfil its surface requirement and return alive with evidence to reach a verdict. | A story about proof can still ask for a familiar field counter. Preserve the verdict and replaceable leads. |
| [Lantern Road](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/places219.js#L4-L35) | Investigate an inn, forge a pass, operate sluices, rescue a miner, cut chains and decide what becomes of a writ. | Distinct scenes offer good individual beats. Reusing the same sequence of interaction points, patrol and exit too often would dilute the effect. |
| [Wild expeditions](https://github.com/EdenLed6/Crownvale/blob/fee4939/web/wild.js#L367-L395) | Lead the stag, deliver a survivor or align the sky. A moving escort must actually reach its destination. | This offers a precedent for a more physical rescue. Using the same familiar sign count as every opening would undermine that difference. |

## Five visits to Briarwood

[Mission progression](../web/valley280.js#L65-L115) and [field interactions](../web/valley280.js#L161-L207) are separate from the [ending records and keepsakes](../web/valestories280.js#L3-L126). The two outcomes of a single story count as two consequences, not two adventures.

| Story | What changes during play | Evidence of success | Permanent trace on the keep |
| --- | --- | --- | --- |
| The lost bellringer | Question the innkeeper, examine tracks and follow the shawl. Lead Nell home in person. | Reaching the village alone is insufficient. Wait for the child. | Bell or lantern |
| The king’s shadow | Observe a patrol. Steal the signed order or ambush the captain. Break contact. | Reach the ferry with the evidence or after killing the captain. | Warrant or broken blade |
| Last caravan | Move with two vulnerable wagons. Decide when to repair and when to intercept raiders. | Unload at the outpost with a surviving wagon. | Sheaf or timber rack |
| Bitter water | Sample both spills in either order. Reach the alchemist and decide whether to talk or attack. | Parley resolves the confrontation immediately. Striking commits to combat. | Antidote flask or copper grate |
| The winter watch | Prepare two barricades, call the attackers and protect a stationary gate. | Withstand the last wave with the gate intact. | Watchfire or iron stakes |

**Check the feel.** In a blind session, ask the player to name the immediate goal before departure. After finishing, ask them to describe their last difficult decision without using the name of a place or character. Record the steps that triggered the reward. If a player describes two successive outings as killing everything, emptying chests and heading home, revisit the goals even when the code paths differ.

## Keep the way back predictable

- [World map](../web/atlas.js#L39-L49) keeps the familiar toolbar. [Primary and optional badges](../web/atlas161.js#L30-L59) respect the selected route. Before the correction, a tracked Tales hunt could appear as an available offer.
- [Panel history](../web/domain-ui.js#L273-L303) records the Briarwood list and individual briefs. Gameplay actions stay out of that history. Phone Back and the visible arrow return to the same list.
- The completed Journal shows the saved outcome. The corresponding model moves and rotates with Highkeep, disappears during editing and shares one mesh with other Briarwood keepsakes. The model is a visual record, with no hidden production or combat bonus.
- Run `node tests/valestories280.cjs` for ten visual outcomes, old saves without adventure data, mesh grouping, rotation, editing, compact history and the five return paths. Run `node tests/atlas161.cjs`, `node tests/atlas175.cjs` and `node tests/focus17.cjs` for quest identity and map guidance.

- Run `node tools/ride-briarwood280.cjs` to follow Nell’s route with Playwright touch input via Tales, walk all five objectives, bring Nell home, settle the bell ending and verify it after reload. Only the timed road clock is accelerated. The script reads target coordinates to tap them and cannot measure whether a player would discover them unaided.

## Remaining risks

1. The caravan and siege both defend an asset. Observe whether movement, repair and wave timing lead to different decisions in practice. A second wave count alone would not justify a sixth mission.
2. The five stories have fixed story beats. A replay preserves the first ending and payout. The absence of another reward helps avoid mandatory repeats but does not establish replay value.
3. Other legacy excursions still deserve their own content review. In particular, a rescued person should stay rescued even when the player leaves a nearby boss alive. Avoid converting every remaining expedition into another minigame.
4. The five additions do not measure long-term enjoyment. Track voluntary replays, wrong departures, repeated routes, early exits and each player's description of what changed in the kingdom. Keep these as observations in consented sessions, with no tracking required for offline play.
