# Crownvale 16.1 | Workforce and housing

## Rules

- The Work panel shows active workers, idle workers, Housing and Highkeep. Gold recruitment is available in Classic and timed mode. Only buildings that have finished construction supply beds. The serverless game retains gold and denies the action if the button becomes stale. [Work panel and hiring](../web/jobs16.js#L177-L254)
- Highkeep supplies two beds. A Cottage at level L supplies L + 1 and a Manor supplies 2L + 3. The active workforce is the smallest of the retained roster, the total number of beds and the Highkeep limit. Upgrading opens room to recruit. The founding city starts with five residents, six beds and room for six workers. [Building values](../web/realm.js#L10-L18) · [Occupancy](../web/realm.js#L82-L115) · [Upgrade previews](../web/hall.js#L19-L25)

| Highkeep level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Workers | 6 | 9 | 12 | 16 | 20 | 25 | 30 | 35 | 42 | 50 | 60 | 70 |

- Existing kingdoms record the residents granted by the old building formula once, retaining paid hires separately. Excess residents return from reserve before any new hire can be purchased. Projects keep their existing assignments and finish at their original speed. Over-cap Council assignments stay recorded, with services limited to the supported headcount after project staffing. Service priority follows Council order. [Migration](../web/realm.js#L52-L63) · [Services](../web/realm.js#L91-L115)
- Recall appears if the Council holds every available worker. It releases just enough assignments in reverse Council order to free a builder. On removal, the city preview shows beds lost and transfers into reserve. Both removal paths protect occupied housing. [Preview](../web/city15.js#L31-L38) · [Build](../web/town.js#L145-L153) · [Building management](../web/domain-ui.js#L244-L251)

## Verification

Run `node tests/workforce161.cjs` using Node, Playwright and installed Chrome. Set `HOUSING161_DIR` to an existing directory to capture the two cap warnings and the reserve state.

- Before the fix the seventh hire succeeded despite a limit of six. The regression failed with `7 !== 6`. After the fix the action stays blocked with no gold deducted.
- Passed touch controls, both individual limits and the combined limit, Classic and timed hiring, insufficient gold, 65 successive paid hires reaching the 70-worker cap, malformed rosters, 21 legacy workers with 15 in reserve, offline settlement, no reserve defense bonuses, occupied-plot protection, staff recall and save reload. Checked horizontal overflow at 320x568, 568x320 and 360x780.
- Existing source suites also passed with `node tests/jobs16.cjs`, `node tests/city27.cjs`, `node tests/assault16.cjs`, `node tests/city15-ui.cjs`, `node tests/management24.cjs`, `node tests/architecture.cjs`, `node tests/city.cjs` and `node tests/town26.cjs`.

These browser and simulation checks use seeded save fixtures for late-game states. They cannot establish physical phone performance or long-term gold balance.
