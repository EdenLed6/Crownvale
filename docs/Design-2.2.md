# Crownvale | Design memory and critique

## One action and its consequence, 25.0

- A named worker affects exactly the workplace shown. A transfer is one transaction. Preserve stock, elapsed fractional production and a project's last worker.
- A guard's position should explain the defended section and actual reach. A resident portrait needs a name. A locked upgrade should show the first missing requirement before the player scrolls past costs.
- Use short labels on the first screen. Offer search when an actual list grows long. Test navigation back to the same shortlist. Check touch access on a populated city in portrait and landscape.
- Selecting a side quest can clarify a shared destination without changing the campaign. A replay challenge should change the player's behavior. Keep optional discoveries separate from the critical path.

## Follow a person or a place, 24.0

- Let either starting point work. A worker can pick a post and a building can pick a worker. Keep quick assignment available. Keep the tapped project in place through crew changes and confirmation.
- Show the work and its result at the site. An animation cannot create resources, extend a timer or make an unstaffed building look staffed. Retain readable static cues with reduced motion.
- Distinguish assigned archers from decorative wall sentries. Show the effect of a post before it consumes a slot. Keep previous orders for returning players.
- Show the next decision first in advanced play, with costs and consequences before commitment. Keep the choice to investigate. Never solve an expedition puzzle through a hint in town.
- Validate with a first-time player. Observe the first mistaken tap and whether they can recover without help. Automated checks cannot answer this.

## The first-play standard, 23.9

Give players one recognizable object to follow. Put the outcome next to the control, including where a worker went and when a resource is due. A new management action should pass six checks before release.

1. Can a newcomer spot the object and its purpose before reading a paragraph?
2. Can they see the cost, recipient and timing before spending?
3. Does the first input produce visible feedback where it happened?
4. Can they tell what changed in the city, roster, inventory or destination?
5. Can they cancel a preview, correct a mistake or recognize an irreversible choice?
6. Would the action make sense in the world without a menu tour?

Target two taps from the city to send or recall at a production building. Track first action, failure recovery and backtracking in an uncoached playtest. Keep long press optional. See [23.9 field protocol](../qa/Review-23.9.md#uncoached-playtest).

## Retained design principles

A player should understand what can be touched, what it costs, how to reverse it, and what changed by playing. Keep deliberate uncertainty in adventure clues and puzzle solutions. Teach the controls, stakes, timing and consequences even there. Preserve choices, challenge and existing saves.

- Put assignment on the workplace itself. Show an empty place, the effect of filling it and the effect of another worker. Distinguish an automatic harvest from expedition rewards and labor on a timed project.
- Show threats on the actual ground. Preview where defenders will stand and how to issue orders. Explain a defeat with the actual attacker and a useful response.
- Attach costs, time, capacity, missing prerequisites and source to the current object. A preview must leave the player's place intact. Keep advanced detail optional.
- Test an uncoached first session. Aim for recognizing purpose in three seconds, staffing from the building in at most two taps, and recognizing threat direction and puzzle controls within five seconds. Observe failed attempts and mistaps. A scripted pass alone cannot establish comprehension.
- All current playtime goals refer to 200 meaningful active hours. Keep existing content. Exclude timers and unattended runs from evidence.

## How to decide

The player owns a town, reads the land and makes a choice. When a feature is unclear, first try changing what the player can see, touch or compare. Reserve text for a clue, a consequence or a number the picture cannot carry.

- **Building.** Show the structure, cost, amount and trigger together. A player must be able to tell a steady bonus from a harvest, five-minute batch or expedition payout. Distinguish current output, next rank and storage cap. Keep improvements in place.
- **Ownership.** In normal play show people working, movement, trade and growth. Clear away scenery when placing, painting or styling. Preserve the player's roofs, river crossing and drawn work as spatial references. Never seed fake streets where a player should be free to build.
- **Exploration.** Maps own travel. Show walking time and risk before commitment. Chart a place on arrival. A repeat traveler can decide whether to walk or ride. Give progress in town a visible effect beyond the gates.
- **Quest journal.** A goal, clue, progress, reward and optional lore belong in a book. No route button, construction shortcut, gear link or shopping list. A reward and a judgment happen in the book itself. Upgrade tracking stays with management and travel.
- **Long arc.** A self-directed 45 to 60 minute offline session should end with evidence of change in the town or its people. Preserve unfinished journeys. No attendance streaks, deadline losses or paid accelerators. The 200 hour goal needs playtest diaries, choices and repeat-session evidence.

## References turned into tests

Use original terrain, words, symbols, quests and characters. These references inform questions to ask during review. They grant no rights to reuse assets.

| Lens | Design check |
| --- | --- |
| [Age of Empires IV, villagers and obstructions](https://www.ageofempires.com/news/age-of-empires-iv-update-9-1-109/) | Can someone see who works here and whether a wall blocks a path? Compare web/civic.js:95-291 and tests/life22.cjs. |
| [Age of Mythology: Retold, blessings and progression](https://support.ageofempires.com/hc/en-us/articles/41613335423764-Age-of-Mythology-Retold-Achievements) | Does a new power have an identifiable cause and duration? Check camp rewards separately from permanent bonuses. |
| [Ikariam community discussion of voyage speed](https://forum.ikariam.gameforge.com/forum/thread/103389-suggestion-increase-freighter-speed-from-3-to-20/?pageNo=1) | Do distance and investment matter without a real-world waiting penalty? Treat this as player feedback. |
| [Last Day on Earth, map discoveries](https://kefirgames.helpshift.com/hc/en/5-last-day-on-earth/faq/1416-crash-site/) | Can a new player find a low-risk supply run? Can a veteran identify a more demanding outing? Avoid expiring rewards. |
| [D&D exploration and travel pace](https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game) | Can a party choose to arrive sooner or arrive better supplied? Test the choice with no money, food or spare health. |
| [Baldur's Gate 3, exploration and player choice](https://baldursgate3.game/about/) | What does a choice change when the player gets back? Test both of Orrek's outcomes and save restoration. |
| [Skyrim, environments and quests](https://store.steampowered.com/app/489830/The_Elder_Scrolls_V_Skyrim_Special_Edition/) | Can a landmark or rumor make a place worth investigating? Keep the solution outside the journal. |
| [The Binding of Isaac: Rebirth, generated runs](https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/) | Does the next visit change a decision? Check sequence, objectives, fog, hazards and room order independently. |

## Critique rounds

1. **A menu can reveal too much.** A quest shortcut makes a usability test fast but skips player discovery. Removed action links, preserved local reward and judgment, and moved side activities to the atlas. Regression checks enumerate every journal state.
2. **A pretty map can still be a list.** Use spatial landmarks with time and risk, place city models from saved coordinates and test taps at narrow widths. Keep entry separate from viewing a pin. A compact briefing remains for equipment and stakes.
3. **Time alone becomes repetition.** First journeys have short active legs. A longer route offers a free detour or a shortcut with a shown cost. Repeat rides skip these interruptions. Short, familiar paths can take one second. The tradeoff is four trail shapes and eight incidents shared across destinations. Add authored regional outcomes before extending the clock.
4. **An empty editor can hide the player's work.** Suppress residents, vegetation, smoke and scenery. Keep the player's buildings, paint and land constraints. Apply lines atomically, allow undo and restore the opening layout on Cancel. The permanent bridge is reserved.
5. **The playtest must survive interruption.** Enter a distant land, suspend on a decision, relaunch and verify the exact choice, cost and time. Repeat after a save import. A saved encounter should never expose the destination before arrival.

## Human study still needed

Play on low and mid-range Android devices. Ask a new player to build, describe the payout, draw over a river, find a low-risk route and complete a chapter without coaching. Record wrong taps, unintended detours, visible stalls, optional decisions and return reasons. Repeat with advanced saves and at least one break of a week. Do not treat a script's route count, elapsed time, repeated walks or an idle producing town as evidence of 320 enjoyable hours.
