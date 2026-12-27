# 21.2 and 21.3 | Households and guild orders

## First two expeditions

1. Tap the Bazaar building row. Under Upgrade, expand **Guild orders**. The six illustrated tabs switch products in place. The counter includes packed, partly made and finished goods for the selected product. [Order panel](evidence/21.9/guild-input.png) · [Control logic](../web/guild219.js#L115-L163)
2. **Pack Wheat** spends three food immediately. Win an expedition and return alive to make flour. Another win makes bread. Import flour to skip the first step at a quoted gold cost. Road travel, defeat and returning empty do not advance a batch. [Progress rules](../web/guild219.js#L41-L80) · [Return hook](../web/citizens190.js#L103-L105)
3. [Sell bread](evidence/21.9/guild-order.png), keep it for a grain appeal in Court or train Lune. Any of these uses the loaf. A second loaf lets Lune choose a permanent [career](evidence/21.9/guild-career.png). A school finishes a new batch in one win. A shop adds two gold to the sale price.
4. Visit Perrin at the farm for [his memory](evidence/21.9/guild-memory.png). Look for [Lune in the city](evidence/21.9/guild-learner.png). Delivery routes need a reachable Bazaar. [Mentor reactions](../web/guild219.js#L81-L87) · [Carts, apprentices and reduced motion](../web/guild219.js#L166)

## Supply and demand

| Pack | Process | Finish | Household |
| --- | --- | --- | --- |
| Wheat, 3 food | Flour | Bread | Perrin and Lune |
| Timber, 4 wood | Planks | Furniture | Cato and Hale |
| Ore, 2 ore | Ingots | Weapons | Oren and Aris |
| Herbs, 5 food | Extracts | Medicine | Lys and Fenn |
| Wool, 4 food | Cloth | Clothing | Nessa and Mira |
| Clay, 4 stone | Tiles | Bricks | Rusk and Elm |

- [Recipes and save validation](../web/guild219.js#L3-L24) accept older saves without orders. Packing requires both buildings. Imports only require the Bazaar and finishing workshop. Orders reserve slots and never draw from the wallet again. Losing a workshop pauses finishing. Restoring it resumes production on a win.
- [Storage and prices](../web/guild219.js#L25-L40) start at two slots per chain. Each three Bazaar levels, the granary and the caravan add storage, capped at seven. Demand rotates every three qualifying wins after the first order. Selling repeatedly reduces revenue by up to three gold. Each win removes one point of that penalty per chain. Roads improve both prices. A caravan lowers import cost. [Court favor and famine](../web/court219.js#L36-L39) change import prices. [Court relief](../web/court219.js#L77-L82) uses matching goods before charging gold.
- The six new apprentices belong to existing households. They remember their career and their last household event. The renderer limits simultaneous delivery parties to three, or one at lower quality. They illustrate the orders. A blocked walking route does not consume goods or block production. Offline saves retain every paid stage, with no passive drain or time gate.

## Verification

Ran `node tests/guild219.cjs --shots` in the project root with Chrome and Playwright. Passed all six chains, twelve career outcomes, insufficient funds, one-time spending, missing workshops, interrupted production, invalid save data, road pricing, Court aid and tariffs, motion settings and four viewport sizes (320x568, 640x360, 360x760, 412x915). The test uses touch controls for ordering, product tabs and apprenticeship, a page reload for persistence and controlled expedition outcomes for progression. [Test source](../tests/guild219.cjs)

Related checks passed individually with `node tests/life179.cjs`, `node tests/town179.cjs`, `node tests/citizens190.cjs`, `node tests/city209.cjs` and `node tests/crown209.cjs`. Browser evidence does not measure sustained frame rate on a physical phone or long-term player enjoyment.

A stricter 44 by 44 CSS pixel minimum failed on the 320px layout. The [compact product grid](../web/guild219.css#L36) now wraps to two rows on screens below 350px. `node tests/guild219.cjs` passed again with the stronger assertion at all four sizes.
