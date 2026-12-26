# Crownvale 15.0 | Hero audit

The 26 Hero findings have implementation changes. C.22 and C.26 overlap H.18 and H.19 to H.21. The evidence below covers synthetic saves, Chrome touch controls and reviewed screenshots. Comprehension by first-time players and a physical Android session still need separate evidence.

## Reproduction and checks

- The 14.0 salvage repro removed unworn Greenwake from the bag, left its Masterwork record and made the save invalid. The new guard checks identity before altering the bag or crediting embers. Invalid old saves are covered separately by the archive work.
- `node tests/hero15-protection.cjs` passed. All 10 Masterworks, worn and unworn, three kits, ordinary salvage and later gains on reload.
- `node tests/hero15-ui.cjs` passed. Touch controls at 360 x 780 and 320 x 568, with fresh fixtures. This exercises both recovery states, all ten rune selections and ten Masterwork choices, a forge purchase, re-tapping the old Equip position, undoing a kit switch, six free modifier previews, Ruby and Pearl purchases, a talent swap, cancelling and confirming retrain, pinned forks in two entrances and a five-tonic batch.
- Reviewed captured states for Hero, filter recovery, special purchases, worn gear, equipment, gem replacement, arts, retraining, project quantities and both fork views. QA caught an obscured rack in 480 x 270, a missing comparison after equipping or leaving the salvage prompt, clipping of the research cost on short phones and duplicated Academy controls. The corrected checks passed.
- Other targeted checks passed with `node tests/<name>.cjs --source` for gear4, kit21, management24, hero-ui, combat42, craft6, wards7, economy10, kingdom91 and research31-ui. Additional checks passed with `node tests/<name>.cjs` for hero27, campaign5, shell9 and atelier12. Legacy checks cover gear drag and cancel, 150 models, six research maps, gesture controls, project bounds and replay protection.

## Finding ledger

| ID | Shipped behavior | Evidence |
| --- | --- | --- |
| H.01 | Protected Masterworks have no salvage control. Attempts at the action boundary also fail. | web/hero.js:235,669,760 and tests/hero15-protection.cjs |
| H.02 | Starter and cosmetic helm use outlines. Empty slots identify the source and a plus signals available gear. | web/hero.js:553-569,593 |
| H.03 | A blue bolt denotes stamina in stats, Arts and the battle meter. Embers retain their flame. | web/hero15.js:4 and web/hero.js:629,710,788 |
| H.04 | Try-on, in-bag, compare and worn states stay distinct. A second equip cannot remove gear. | web/atelier12.js:291 and web/hero.js:644-657,735 |
| H.05 | The active kit carries a check and weapon. The row shows filled arts, relics and runes with switch undo. | web/hero15.js:5 and web/hero.js:769 |
| H.06 | Slot and all-gear names, search, favorites, crests and expandable supplies near the rack. | web/hero.js:572,586-605 and web/gear4.js:296 |
| H.07 | Paths and Heirlooms list equipped choices and capacities above their tabs. Locked entries lead with effects and include source clues. | web/campaign5.js:90-111 |
| H.08 | Weapon mastery shows trip marks, three starting pips, choices after rank-up and applicable awakening targets. | web/shell9.js:39-48 |
| H.09 | Fitted families, owned families and partners appear before folded Discoveries. Risk requirements and lost pair mode are visible. | web/combat42.js:106-126 |
| H.10 | Ready has an eligible count. Show locked recovers filtered matches without changing group or query. Misspellings get a different reset. | web/hall.js:343,388 |
| H.11 | Selected recipe, facility, research and expandable shortages share one panel. A blocked action names the blocker. | web/hall.js:283-310 and web/hero15.js:75 |
| H.12 | Yield labels, stepper, total output, independent bookmark and favorite controls. | web/shell9.js:58 and web/economy10.js:148-154 |
| H.13 | Explicit brew actions and costs for workshop tonics. The city work covers workshop confirmation and local stock. | web/hall.js:198-210 and city QA |
| H.14 | Shared upgrades, wearable equipment and materials are separate. The city work covers workshop labeling. | web/hall.js:217-229 and city QA |
| H.15 | Slot and ownership filters preserve search. Foundry shows held ingots and shortages. | web/hero15.js:16, web/hero.js:586 and web/hall.js:217-224 |
| H.16 | Modifier taps preview the affected item, kits, stat changes and price. Apply commits once. | web/hero15.js:19-53 and web/hero.js:738-744 |
| H.17 | A special selection owns the purchase area. The normal action is blocked while open. The prior selection returns on close. | web/hero15.js:84, web/hero15.css:33-39, web/hall.js:355 and tests/hero15-ui.cjs:28-47 |
| H.18 | Runes show both named sites and fitted sockets. District pieces show star, ownership and active pair separately. | web/craft6.js:61-75 and web/wards7.js:233-247 |
| H.19 | Training shows XP and level points with paid and next rank. Talents show victory points and their earning rule. | web/progress.js:15-23 and web/hero.js:690-696 |
| H.20 | Named schools, locks, highlighted prerequisites, active skills, effects and assigned slots. | web/hero.js:683-703 and web/hero15.js:59 |
| H.21 | Numbered combat slots preview swaps, highlight changes and name the art being unequipped. | web/hero.js:705-718 |
| H.22 | Retrain shows the actual refund count, all three kits, default actions and cost before confirmation. | web/hero15.js:54 and tests/hero15-ui.cjs:64-68 |
| H.23 | Research links products by icon, output and workshop. Permanent health is distinct from income per victory. | web/domain-ui.js:134-147 |
| H.24 | Two branches show side-by-side costs, effects, lock and shared merge. The acquired node flashes. | web/hero15.js:97 and web/domain-ui.js:22-23 |
| H.25 | Fit is separate from recentering. Short phones collapse the school selector. Pinned nodes persist through Academy and standalone Research. | web/domain-ui.js:18-23,47,76 and tests/hero15-ui.cjs:69-78 |
| H.26 | Vaults sits in the Academy header. Switching tabs clears both temporary controls. | web/domain-ui.js:17 and web/hall.js:175 |

## Release candidate checks

- Reproduced 45.16 px school buttons at 320 x 568 and 38 px map controls at 640 x 320. Widened the compact row to use the available gutter, and arranged landscape controls in a two-column grid where needed. Inspected both layouts with schools open and with Fit applied.
- Restored the selected route clue inside the two-branch comparison, retaining the location label on taller displays. The short layout keeps the route effect and merge visible. Corrected the 2.13 px overflow of Kingsbane ingredient totals at 360 x 780.
- `node tests/<name>.cjs --source` passed for roundtrip10, work11-ui, regalia13, research31-ui, hero15-ui and economy10 in the source workspace.
