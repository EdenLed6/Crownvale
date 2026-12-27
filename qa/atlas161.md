# Crownvale 16.1 | World map and quest credit

## What to check

- Select the second chapter. Briarwood has a gold diamond and the preview names the pack leader. Once the chapter is ready, a green tick indicates a reward in Journal. Previously charted places use a separate compass mark. [Markers](../web/atlas161.js#L10-L72)
- Track the Pale King and pin a normal wolf-area order. Tales has the gold diamond. Briarwood has a blue diamond. Its preview identifies which order counts and which hunt needs a different trip. Unaccepted orders appear under the white exclamation mark. The primary objective stays visible when switching map types. [Relevance](../web/atlas161.js#L3-L9) · [Preview](../web/atlas161.js#L73-L94)
- A single location may have several reasons to visit. The map shows the most important marker and the preview lists other eligible work. Available orders must first be accepted. Exploration-only goals distinguish normal exploration from a hunt on the same path. Atlas icons identify regions and modes without disclosing solutions.
- Dungeon finds use the next populated layout and exclude depleted stocks. Wilderness clear bonuses come from the reward table. Frontier cargo still follows the selected danger and surface route. [Loot](../web/atlas161.js#L95-L107) · [Frontier rules](../web/way14.js#L122-L128)

## Reproduction and evidence

Run `node tests/atlas161.cjs` with Chrome and Playwright available. Set `ATLAS161_DIR` to an existing folder to capture screenshots. The test uses touch events and seeded kingdom milestones. The original failed with `Campaign target needs a gold diamond`. The added loot test first failed with `Available chest missing`. Both passed after implementation. The expanded test checks all 36 royal, wild and frontier previews without changing the save, including depleted chests, a hunt exception, accepted background orders, reward states and the departure touch target at three screen sizes.

The first `node tests/atlas22.cjs` run caught ribbon overflow at 320x568. Moving the badge to the pin fixed the overflow. The rerun passed 12 sizes. Additional passing source checks during development used `node tests/atlas4.cjs`, `node tests/way14.cjs`, `node tests/world15-trips.cjs`, `node tests/campaign9.cjs`, `node tests/world91.cjs`, `node tests/works13.cjs` and `node tests/guide31.cjs`.

These Chrome checks establish route preview consistency for the tested states. They cannot establish physical-device legibility, play duration or unaided player comprehension. The 36-route sweep excludes separate Saga, Oath and Trial screens.
