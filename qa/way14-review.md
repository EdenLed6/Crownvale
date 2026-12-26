# World and journey acceptance record | 14.0

This record covers mobile Chrome with touch emulation, the project source and scripted test fixtures. The player did not participate in these runs. No account, journal navigation link, economy change, forced trip or save field was introduced in this workstream.

## Findings and changes

| Problem | Evidence and treatment |
|---|---|
| The Find preview's X left the map switched from Realm at 1.4x to Frontiers at 1x. | [Reproduced](way14-before.log). Dismissal now restores the original map camera and Back still returns to the filtered list [atlas.js:151](../web/atlas.js#L151). |
| The map showed a suggested case instead of the player's selected city project. The preview showed two goals without saying which required a win. | [Before](way14-before-map.png) and [after](way14-map.png). The pin and legend now reflect the project when no more specific quest needs the space [way14.js:56](../web/way14.js#L56). [Compare the old preview](way14-before-trip.png) with the [new preview](way14-trip.png). The forecast uses the actual departure eligibility check [way14.js:4](../web/way14.js#L4). |
| After manually lowering risk, the road could still suggest an unavailable Watch objective. | [Ineligible risk](way14-low.png). The road uses only eligible goals [way14.js:52](../web/way14.js#L52). Underpasses explicitly show surface-only requirements. They can still qualify for other objectives. |
| A pinned Pale King hunt vanished from Find when a field order had primary focus. | [Reproduced](way14-extra-before.log). [Parallel orders](way14-parallel.png) and [their payout](way14-orders.png) are distinct from [the boss](way14-wolf.png). Road danger and raw boss statistics are separate [wayfinder11.js:82](../web/wayfinder11.js#L82). |
| Clear rewards, cargo and local bonuses were difficult to compare. | [Loot view](way14-loot.png) includes a gold range, predicted common goods with season effects, and separate return bonuses when applicable [way14.js:112](../web/way14.js#L112). Random scavenging and incidental rewards are excluded. |
| Case options could repeatedly offer the same field rule. | [Stories](way14-stories.png) prioritizes unsettled incidents and rotates mechanics within each group. All 20 remain available [way14.js:94](../web/way14.js#L94). Reordering does not add unique hours. |
| The narrow preview split the location name. Landscape offered a cramped scroll region. | At 262 x 534 [before](way14-narrow.png) and [after](way14-narrow2.png). At 480 x 270 [before](way14-short.png) and [after](way14-short2.png). A side action column reclaims vertical space for the brief [way14.css:48](../web/way14.css#L48). Some details still require scrolling. |

## Verification

- `node tests/way14.cjs --shots` passed. [Results](way14-final-way14.log). Camera, threat, Hunt diversion, project and companion returns, unavailable Watch, 600 work and 1,200 Watch admission comparisons. These checks project departure state with seeded progress.
- `node tests/way14-extra.cjs --shots` passed. [Results](way14-final-way14-extra.log). Pinned hunt, simultaneous quest payment, courier admission, case ordering, and 250 first and repeat goods settlements across all regions, risks and supported underpasses. Settlements set objective completion flags and run the actual in-game reward handler. They do not simulate fighting.
- `foreach ($t in 'world91','wayfinder11','map31','watch13','works13','bonds13','campaign9','story11-ui','world23','routes43') { node "tests/$t.cjs" }` passed in the second pass. [216 previews](way14-final-world91.log), [six Find layouts](way14-final-wayfinder11.log), [map navigation](way14-final-map31.log), [Watch](way14-final-watch13.log), [works](way14-final-works13.log), [companions after the Kingdom correction](way14-final-bonds13.log), [case outcomes](way14-final-campaign9.log), [investigation controls](way14-final-story11-ui.log), [arrival](way14-final-world23.log), [regional choices](way14-final-routes43.log).

Uncoached comprehension and retention remain open. For the next phone session ask the player to predict which of two Briarwood routes satisfies each tracked quest. Then compare an eligible surface Watch with its lower-risk or underground alternative. Finally ask what Hartwalk will bank after returning with all three beacons but zero kills. Do not supply the answers in advance.
