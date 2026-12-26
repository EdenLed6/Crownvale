# Crownvale 8.0 | Field contracts

In a Frontier with three settlements open Plan > Field contracts. Choose one. Tap Plan by the marked post, then give the order. Three successful posts before the main victory bank the extra XP. The first win per contract per region adds one insight and secures a local ally. Auto remains usable for ordinary Frontier objectives and does not issue orders. Closing the game or opening Plan pauses the mission.

| Path | First visit | After securing an ally |
| --- | --- | --- |
| Infiltration | Evade a moving watch sweep, or Vanish. Discovery alerts nearby enemies. | Watchfires slow the patrol, which now scans in both directions. |
| Rescue | Lift a survivor, regroup midway, deliver home. Hits cost escort hearts. Spend stamina to mend or fall back. | Hospices add a heart. Clear the nearby guards first. |
| Survival | Keep an ember alive. Travel drains fuel and hazards double consumption. Refuel once per leg, then restart the trail if lost. | Hearths add fuel but a hit spills 20% of a leg's supply. |
| Siege | Plant a charge. Exit the blast ring before ignition. | Sappers lengthen the fuse. Keep the signal within a second perimeter. |

[Model and save checks](../web/missions8.js#L38) · [Active rules](../web/missions8.js#L89) · [Victory and guard](../web/missions8.js#L146) · [Plan controls](../web/missions8.js#L181) · [3D signals](../web/missions8.js#L260) · [Combat integration](../web/tactics7.js#L193) · [Recovery](../web/expeditions6.js#L106)

In formation fights on a contract, consecutive routine strikes at the weapon's preferred range draw a faster guard. Higher power increases that reduction. Vary distance or counter. A completed siege removes the adaptive guard. The terrain influences powder radius, provision cost and post order. Completion can silence patrols, heal the escort's protector, clear hazards or breach enemy defenses.

## Checks

Run from the project root with the Playwright module path from verify.ps1.

- Before development, `node tests/missions8.cjs` failed with `AssertionError [ERR_ASSERTION]: field contracts loaded`.
- `node tests/missions8.cjs --shots` passed 400 region, tier and contract combinations and 400 return variants. The test positions units directly for tactical scenarios and resolves the main objectives with fixtures. It checks failure recovery, invalid data, real victory settlement, unique payouts, local allies and repeated boss strikes.
- Chromium touch tests checked widths 320, 360 and 740. A real touch event moved the stick. Test positioning then placed the hero by the post. Tap, arm, pause, reload, reposition and let the active game clock detonate the charge. [Offers](missions8-offers.png) · [Active](missions8-plant.png) · [Warning](missions8-blast.png)
- `node tests/tactics7.cjs` passed 15,000 strokes, 9 builds, 100 region and tier combinations, 720 combat patterns. `node tests/expeditions6.cjs` passed 360 routes and 3 viewport layouts.
- The first screenshot arrived before the warning rendered. The test now waits for the named visible mesh. Added an accessible Plan label for the active contract and post. The final contract and combat runs passed again with the label assertion.

## Limits

The 80 regional alliances share four systems with four follow-up variations. The three physical posts already belong to each region. Their positions and terrain affect traversal, but the routes can still become familiar. Automated trials establish state transitions and payouts. Human pacing, screen reader behavior on a handset and long-term retention remain unverified.
