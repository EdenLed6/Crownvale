# Crownvale 9.1 | City and Hero

## Three review rounds

1. A first-time merchant with 54 timber, a Bazaar and a 20-timber request could not ship before a profession choice. The result depended on whether an unrelated action had initialized profession data. A valid shipment now creates uncommitted progress and grants the normal 8 gold. A failed shipment leaves the previous state untouched. On a controlled second test with exactly 50 timber and multiple upgrade options, shipping left 30 timber but three site cards still showed Ready. The shipment now rebuilds eligibility while retaining the selected tab, scroll and filter. See [transaction](../web/paths8.js#L36), [refresh](../web/paths8.js#L82) and [merchant screen](kingdom91-merchant.png).
2. The upgrade model also matched the mirrored field-control preview styles. [Upgrade models](../web/kingdom9.css#L28) use a dedicated selector. [Construction](../web/hall.js#L50) and [crafting](../web/hall.js#L267) now report the first specific shortfall and retain the full price breakdown. [Windmill](kingdom91-station.png) and [sword](kingdom91-craft.png). An empty [starter Hero](kingdom91-hero.png) no longer presents three identical kits or an empty collection button. Empty slots explain where to find gear. [Kits](../web/hero.js#L545), [slots](../web/hero.js#L583), [optional skills](../web/campaign5.js#L100).
3. The early reward hint suggested any expedition worked. A dungeon victory grants the first piece, while finishing a normal outdoor visit alone does not trigger this reward. [Hint](../web/hero.js#L559), [dungeon](../web/rules.js#L77), [saga commission](../web/sagas.js#L438). District controls fell short of the 44 CSS pixel target. The revised [button size](../web/kingdom9.css#L37) and [spacing](../web/kingdom9.js#L140) passed non-overlap checks at 320x480, 360x740 and 740x360. [Small phone capture](kingdom91-district.png).

## Evidence

Each round first reproduced failures in the new [touch test](../tests/kingdom91.cjs) before applying the corresponding change. The test also forges an item, equips it through Hero, reloads, verifies expenditure and validates the save. The screens use Chrome touch emulation and staged inventories. These results do not measure physical comfort or a player's long-term economy.

Commands in the project root with Chrome and Playwright available. All 17 distinct scripts exited 0. Six affected scripts also passed a second time after the final changes.

```powershell
node tests/kingdom91.cjs --shots
node tests/hero-ui.cjs --source
foreach ($name in 'craft31','paths8','kit21','campaign5','kingdom9','gear4','menus25','hero27','wards7','management24','stations23','editor22','editor23','camera30','combat42') {
  node "tests/$name.cjs"
  if ($LASTEXITCODE) { throw $name }
}
```

