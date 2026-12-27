# Crownvale 21.6 and 21.8 | Regional rites and Campfire

## Play paths

- Open Companions, then Campfire. Select a portrait and a path. Each person remembers one route and one ending per save. Switching travelers preserves every unfinished story. The eight Campfire travelers accompany the existing fellowship. One Campfire skill is active at a time.
- Follow the Journal clue to World > Frontiers and the named region. Check the field map for the local condition. Defeating a warden, completing three objectives, surveying 55% or winning above half health can advance an arc. Survey and objective trips allow a safe early return. Death does not earn progress.
- Return alive for 30 XP. At Campfire choose an ending for 45 XP and rank 2. Take two steel or pledge a bond. The pledged traveler reaches rank 3 when their named partner has an ending. A playthrough sees eight of 32 endings.
- On surface Frontier trips at risk 3 to 5, finish three objectives and approach the warden. Each regional boss wears one of six crests and performs a six-second opening rite. The existing boss name, attacks, later phases and loot remain. Each rite is an opening in a regional encounter, not an extra destination.

| Rite | Counter | Miss |
| --- | --- | --- |
| Blind Huntsman | Stand still and hold fire for 1.6 seconds | Bolt |
| Glass Queen | Select the crown with a shadow to break her armor | Pitch |
| Hollow Knight | Wait for the visor, then disarm in the last 2.5 seconds | Charge |
| Mire Mother | Stay inside the ring near the boss for 1.6 seconds | Ripple |
| Bell Keeper | Silence either bolt or maul and dodge the other | Howl |
| Siege Architect | Pull left and right braces, then break the ram. Each brace removed weakens armor | Quake |

A missed counter starts the normal telegraphed attack. Retreating into fog cancels the rite. Auto does not answer the touch puzzles on the player's behalf.

## Checks

Run from repository root with Playwright on NODE_PATH and Chrome available.

- `node tests/legend219.cjs` passed in Chrome touch emulation. The test checks all 32 endings, each skill's measured effect, old and malformed story state, return gates and duplicate payment. It exercises six rites across the 40 regional boss variants, failures, fog cancellation and low-risk exclusion. It taps through a story, pauses a real Witchlight opening, reloads and taps the correct crown. Four viewport sizes, zero page errors.
- `node tests/arms209.cjs`, `node tests/combat190.cjs`, `node tests/bestiary23.cjs` and `node tests/bonds13.cjs` passed during integration.
- Visual review found the first landscape layout covered the hero. A second layout overlapped Skills. The final layout clears the center and all HUD buttons at 568x320. The regression checks HUD intersections at 320x480, 568x320 and 360x780. Set SHOTS219 to the output directory to reproduce the six screenshots.
- Story and combat matrices use deterministic state fixtures. The checks do not establish physical phone timing, difficulty balance or long-term enjoyment.

## Source locations

- Stories, progress, rewards and portraits in `web/legend219.js:3-122`. Companion entry in `web/bonds13.js:224` and local hint in `web/expanse.js:304`.
- Combat skills in `web/hero.js:406-410` and `web/hero.js:480-488`. Rites in `web/legend219.js:124-231` with tick and model hooks in `web/bestiary.js:242` and `web/bestiary.js:512`.
