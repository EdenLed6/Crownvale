# 21.4 and 21.5 | The Lantern Road

Open **World > Realms > Briarwood > The Brindle Inn**. The same story button resumes your current location. Tap any open path for a route, or drag on the field to steer. Tap the map to see the whole location. Approach a gold marker to reveal the action. The green arch leads onward. Back returns to the map with your progress intact. [Atlas entry](../web/atlas.js#L175-L197) · [Movement and camera](../web/places219.js#L378-L437)

| Place | What changes |
| --- | --- |
| [The Brindle Inn](evidence/21.9/place0-360.png) | Investigate a lamplighter's disappearance. A sailor and a ledger give you two leads in either order. |
| [The Eel Warrens](evidence/21.9/place1-320.png) | Time your crossing of a rotating guard's sight line. Steal a seal and forge a dock pass. |
| [Mackerel Quay](evidence/21.9/place2-390.png) | Follow footprints, a cut rope and a net across the docks. |
| [Drowned Choir](evidence/21.9/place3-640.png) | Turn both sluices to reveal a crossing through a flooded abbey. |
| [Saffron Exchange](evidence/21.9/place4-360.png) | Trade silk to free a ferryman or pay three gold. The barter path stays open at zero gold. |
| [Cinderdeep](evidence/21.9/place5-640.png) | Find a pick, free the miner and lead him out. He follows your trail automatically. |
| [The Grey Orchard](evidence/21.9/place6-360.png) | Kindle three flames. Cold takes a heart when the timer runs out. Each flame resets the clock. |
| [Falcon Gate](evidence/21.9/place7-390.png) | Take a bow. Dodge the watch and break both chains to lower the crossing. |
| [The Ivory Court](evidence/21.9/place8-320.png) | Steal a verdict. An optional cloak absorbs one alarm. |
| [Under the Six Bells](evidence/21.9/place9-360.png) | Free the lamplighter. Publish the verdict for witnesses and three starsteel or hide it to fund a refuge and receive twelve gold. |

Losing all three hearts resets only this location. Each crossing gives XP and materials once, lights one permanent lamp at the keep and registers a road pledge. [Story rules and rewards](../web/places219.js#L37-L123) · [City decoration](../web/places219.js#L135-L144) · [Watch and cold](../web/places219.js#L498-L530)

## Verification

- `node tests/places219.cjs` exercises touch entry, a full inn traversal across a reload, the map toggle, location saves, hit testing at four sizes, guard damage, cold, the cloak, both payment paths and both endings. It generates routes for all ten locations, counting 316 route nodes including repeated cells. The route test sets positions directly. It does not measure how long players take.
- Integration passes with `node tests/trips17.cjs`, `node tests/atlas175.cjs`, `node tests/atlas179.cjs` and `node tests/voyages209.cjs`.
- Screenshots use Chrome mobile emulation and seeded starts. Check physical Android visibility at the edge of a notch, ease of avoiding the watch and cold timer comfort in a player session. This optional storyline uses compact 11 by 11 walk grids. The evidence does not establish long-term retention.
