# Households of Crownvale

## Playing the first story

Open Highkeep's Upgrade panel. Choose **Iva · Steward** and enter the hall. Look at the two seals below the scene. Touch the matching shelf and counter in order. Incorrect touches leave progress intact. [Door entry](../web/town179.js#L46-L54) · [Interactive rooms](../web/citizens190.js#L124-L194)

The first errand requires a win in the regular Briarwood dungeon. The Pale King hunt, defeat and turning back do not count. Journal > Active > Neighbors stores the clue. The map adds the field objective as a secondary lead. On victory, visit Iva to review the promise before confirming. Open court pays wood and reveals the next lead at Lion Rampart. Silent guard pays stone and leads to Rook Camp. A choice changes both the next witness story destination and the colored pennants on the building. [Quest data and choices](../web/citizens190.js#L3-L76) · [Journal, field rule and returns](../web/citizens190.js#L77-L122)

| Building | Resident | First destination |
| --- | --- | --- |
| Highkeep | Iva, steward | Briarwood |
| Windmill | Perrin, baker | Gloamwood |
| Bazaar | Nessa, dyer | Windward Reach |
| Tavern | Cato, innkeeper | Witchlight |
| Smithy | Oren, founder | Kilnheart |
| Alchemist | Lys, apothecary | High Rime |
| Quarry | Rusk, mason | Deepmark |
| Archive | Edda, archivist | Gullscar |

- Each trade has three stages with two promises per stage. There are 24 authored stages and 25 possible field destinations across all branches. One save can complete one branch per family. The second promise grants insight or ore. The third grants starsteel or a tonic and repeats that gift on subsequent wins at that family's final destination. The household must have a building to pay. Duplicate buildings share the same progress and removing one does not erase the family.
- [Town life](../web/citizens190.js#L218) uses the existing walkable alleys. Figures deliver, pause to trade and walk back. The first three appear at the beginning of an unobstructed town. Up to six named figures walk in high detail and up to three in battery saver. Dense layouts with no legal route omit figures. Building cards remain available. Edit mode hides the actors and decorations. Reduced motion freezes the new figures.
- One baked set of doorway arches changes at Highkeep levels 1, 4, 7 and 10. Personal pennants show earned choices. These are architectural additions to existing building models. They preserve player placement and paint.
- Interiors are animated, illustrated scenes with tappable objects. The town exteriors are 3D. Residents have repeating delivery routines. Their stories share the same two-item interaction and reuse existing expedition locations.

## QA

`node tests/citizens190.cjs --shots` passed using Chrome touch emulation. The suite checked 192 branch steps across all eight choice combinations in each of eight households, 576 intermediate state checks, 32 room layouts across four screen sizes, actual taps, two reloads, city movement, editing, reduced motion, wrong destinations, death, premature gifts and duplicate payment. Additional branch tests use constructed victories and prepared building state. They do not establish phone performance or play duration.

Regression checks caught a mislabeled first choice, missing distinction between a hunt and dungeon, incorrect cave preview and repeated final payout on the same return. The corresponding checks passed after corrections.

Adjacent source suites passed with `node tests/<name>.cjs` for perf174, life179, render1810, town179, industry174, journal161, life22, render17 and atlas175. The pan workload measured 56,252 triangles and 60 calls, with 5,747 triangles at idle and no GL error. See the final packaged suite for integrated results.
