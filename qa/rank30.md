# Crownvale 3.0 | Building roles and levels

The former Ranks page mixed twelve rows of upgrade prices with a separate choice of building bonus. A player can now answer three questions on the same building. Upgrade shows the next change and cost. The workshop shows its own output. Roles shows which extra bonus applies, when it grows and what a switch costs.

## Player-facing decisions

| System | What changed | Evidence |
| --- | --- | --- |
| Building levels | Retained levels 1 through 12 and existing requirements. The Upgrade tab previews the next role bonus at milestones and identifies when a free choice is available. | [Upgrade panel](../web/hall.js#L43), [level 7 to 8](role30-upgrade.png) |
| Building roles | At level 4 choose one free role per building. Merchants add 2, 4 or 6 gold per saga victory. Sentries add 4, 8 or 12 max HP. The bonus increases automatically at levels 8 and 12. Only one can be active. Switching costs 20 gold. | [Role choice](../web/domain-ui.js#L38), [effect](../web/realm.js#L79), [payout](../web/realm.js#L136), [before unlock](role30-locked.png), [free choice](role30-choose.png), [active](role30-eighth.png) |
| Duplicate buildings | Keep the existing strongest-level rule on shared production upgrades. Each building's role applies independently. The overview shows a role badge. | [Cards](../web/hall.js#L73), [overview](role30-list.png) |
| Gear | Smithy shows the gear level cap, sword attack or coat health now and after forging, and the required Smithy level when capped. | [Forge panel](../web/hall.js#L167), [craft](role30-forge.png), [rules](../web/rules.js#L54) |
| Hero training | Training shows points, XP until the next point, attack and harvest bonuses or normal dodge cooldown now and after training. Timed dodges still recharge sooner. | [Training](../web/progress.js#L14), [cooldown](../web/hunt.js#L100), [example](role30-training.png) |
| Hunt | The wolf's actual base health and attack replace the rank label. The first victory grants a permanent +4 damage. The unrelated story task no longer appears in this briefing. | [Hunt](../web/legends.js#L15), [enemy](../web/dungeon.js#L13), [briefing](role30-wolf.png) |
| Trials | Every region now has three star positions. The filled and empty stars sum to three. | [Trial display](../web/progress.js#L26) |

Internal school, role and level data stay compatible with existing saves. The tab uses the pre-existing action ID so Back and scroll restoration keep working. The old twelve-row cost table was removed. Its tradeoff is that Upgrade shows the immediate purchase cost instead of a long-term shopping list. The role milestones remain visible together. No new currency or upgrade step was added. The word rank remains in an NPC's speech about military identity, [sagas.js](../web/sagas.js#L193).

## Reproduction and checks

Run with the Playwright module path configured by [verify.ps1](../verify.ps1#L3).

- `node tests/rank30.cjs --before` [failed](rank30-red.log) on the 2.9 Ranks tab. [An extra check](rank30-briefing-red.log) caught an unrelated sword objective in the hunt briefing during review.
- `node tests/rank30.cjs --captures` [passed](rank30.log). Tested free selection, failed and valid switching, stale input, persistence, actual payout on victory, unlocked and capped values, training, trials, gear and hunt values. The layout checks covered 320 x 568, 390 x 844 and 640 x 360. [Test source](../tests/rank30.cjs#L12).
- Related checks passed using `node tests/<name>.cjs` for [management24](rank30-management24.log), [menus25](rank30-menus25.log), [city27](rank30-city27.log), [hall21](rank30-hall21.log), [stations23](rank30-stations23.log), [realm-ui](rank30-realm-ui.log), [combat26](rank30-combat26.log), [rules](rank30-rules.log) and [hunt29](rank30-hunt29.log). No pre-existing assertions changed for this work.
- These checks used desktop Chrome with touch emulation. Comprehension on a first visit still needs a player session.
