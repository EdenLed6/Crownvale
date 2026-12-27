# Crownvale 17.4 | Regional pacts

In Kingdom > Great works, the first construction in each district opens one dilemma. Pick one beneficiary or tap again to withdraw the pledge. The pledge remains reversible until the player meets the local objective, stands beside the gold flag for one second and returns alive. One side then becomes permanent for that district. Each sealed agreement awards 45 XP once and adds a colored pennant to the district's built sites.

[Choice](evidence/17.4/pacts-choice.png) · [Field map](evidence/17.4/pacts-field.png) · [Departure](evidence/17.4/pacts-exit.png) · [District outcome](evidence/17.4/pacts-sealed.png)

| District | First option | Second option |
| --- | --- | --- |
| The far bank | Map 35% of Alderfall to ferry families. The first track restores 14 HP. | Reach the Gullscar survivor for the pilots. The first kill grants four seconds of protection. |
| Winter refuge | Mine two Deepmark seams for the miners. The first seam disables two hazards. | Cleanse a Mirewatch spring and keep health above half at the flag for the hospice. The second spring heals 25 HP. |
| The free road | Bring the mason home in Old Vey. Rescue grants four seconds of haste. | Defeat two Rook Camp guards for the scouts. The first kill restores 20 HP. |
| A city of names | Open two sluices and map 30% of Stillwater. The second sluice grants six seconds of protection. | Restore three seals in Quiet Halls. The first seal grants three seconds of haste. |
| The last crown | Take two standards and defeat three foes in Broken Host. The third standard restores 35 HP. | Defeat the lord of Hollow Crown. The final seal grants four seconds of protection and haste. |

Effects start on future surface expeditions in the selected region, once per trip. An unfinished promise, a different region and an underground route confer no pact benefit. These are ten authored outcomes across five decisions. A single kingdom can seal at most five. They do not establish a specific number of unique play hours.

## Verification

Run `node tests/living174.cjs` from the checkout with Chrome, Playwright and Node. Setting `SHOTS174` to an existing directory captures the four screens. The initial test failed because no district choice existed. A later test passed an out-of-region copy of a trip to the update hook and found that the hook depended on the launch guard. It now independently checks the active trip, choice and region.

The final test exercised touch selection, cancellation, reload, unsupported saves, ten branches, surface and underground eligibility, unfinished return, death, single payment, ten regional benefits and three layout sizes. The withdrawal flow used the actual field update, Leave, Return and save restore. Fixtures supplied the construction ranks, mapped cells, location and objective states. Browser QA covers these mechanics. Human playthroughs and long-term balancing remain open.

[District state and field effects](../web/works13.js#L366-L498) · [Expedition update](../web/expanse.js#L337-L346) · [World preview](../web/way14.js#L5-L20) · [Exit preview](../web/hall14.js#L33-L41)

Affected source reruns all exited 0. Commands were `node tests/works13.cjs`, `node tests/way14.cjs`, `node tests/way14-extra.cjs`, `node tests/bonds13.cjs` and `node tests/watch13.cjs`.
