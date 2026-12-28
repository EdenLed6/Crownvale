# Crownvale 24.0 | Individual workers

## Two routes

- Keep Send for the next available worker. Open [Choose](evidence/24.0/worker24-choose.png) to send a specific idle person. [Iris](evidence/24.0/worker24-assigned.png) fills the bakery slot and [walks](evidence/24.0/worker24-walk.png) when the panel closes. [Production](../web/work229.js#L19-L31) and [active upgrades](../web/work229.js#L49-L61) keep their existing crew controls.
- In Work, expand Who works where and choose a portrait. Idle residents see [available destinations](evidence/24.0/worker24-places.png) including duplicate buildings, active projects and Council posts. Choose an assigned portrait to recall that person. An active project's last worker stays until completion or cancellation. [Selection and submission](../web/work240.js#L64-L145) keep the choice inside the open panel and recheck room before spending anyone's time.

## Persistence and tradeoffs

[Workplace resolution](../web/work240.js#L3-L63) uses the chosen building, even when another one shares its profession. Existing saves with no explicit workplace and workers whose workplace was removed use the first remaining matching building. [Validation](../web/realm.js#L113-L131) rejects repeated IDs, incompatible roles and invalid IDs. [Roster reconciliation](../web/work239.js#L5-L36) retains assigned identities when housing shrinks. Trade output and caps remain shared. Distinct places specify where the worker appears. They confer no extra resources. Recall followed by Send is required to transfer a full post.

[Walks](../web/town229.js#L71-L132) require reachable doorsteps and motion enabled. Only the latest trip plays when several assignments are made before closing the panel. The [moving name](../web/work240.js#L146-L159) ignores touch and hides near screen edges and city markers. Instant assignment still works for inaccessible sites and reduced motion.

## Verification

- `node tests/work240.cjs` passed after initially failing to find Iris at the Windmill. It exercises named assignment, dismissal, shared quotas, reload, named travel and recall from a second Windmill, quick Send, Council, project crews, earlier saves, housing changes and invalid placements. Touch layouts include [320](evidence/24.0/worker24-picker320.png), 360, [412](evidence/24.0/worker24-picker412.png) and 640 pixels.
- `node tests/work239.cjs` exposed an upgrade crew beneath the stationary header. [Panel restoration](../web/domain-ui.js#L306-L311) brings newly started timed upgrades into view and preserves Back behavior. The test passed after correction. `node tests/menus25.cjs` caught closed picker buttons retaining geometry. Explicit hiding fixed the issue. All 83 station views passed in both layouts.
- `node tests/work229.cjs`, `node tests/workforce161.cjs`, `node tests/jobs16.cjs`, `node tests/provisions17.cjs`, `node tests/town229.cjs`, `node tools/fieldwork17.cjs` and `node tests/rank30.cjs` passed. `node tests/hall21.cjs` requires generated Crownvale.html and passed 36 building layouts after isolated packing with `node tools/pack.cjs`. These checks exercise interaction and layout in Chrome. They do not measure unprompted discovery by new players.
