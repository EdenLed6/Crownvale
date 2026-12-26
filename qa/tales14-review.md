# 14.0 | Roadside investigations

Four authored books use the existing World, frontier controls and Journal. Each crosses five regions. Read clues in any order, solve the local problem and choose support at the next site. The field journey and the investigation can end differently. The saved evidence and the verdict are independent of the local hunt.

## How to find the first scene

Choose World, Frontiers and Alderfall, then travel on the surface. The field map gives a bearing to the Red Inn. Walk up and use Enter. Follow two clues, then solve the deduction. The next chapter takes place in Mirewatch. The other books begin in Witchlight, High Rime and Kilnheart.

[Door](tales14-play-arrival.png) · [Red Inn](tales14-inn.png) · [Field evidence](tales14-fieldmap.png) · [Question](tales14-name.png) · [Tank](tales14-pour.png) · [Weights](tales14-weigh.png) · [Path](tales14-trail.png) · [Seals](tales14-dial.png) · [Verdict](tales14-ending4.png) · [Highkeep](tales14-colors.png)

- [Four stories, 20 chapters](../web/tales14.js#L4) feature the rescue of a child and her brother, a ship in a marsh, a missing wolf pack and poisoned army wages. Each has two evidence scenes, one of five rules and a lasting decision. The Red Inn includes an illustrated room. Other venues use a compact introduction.
- [Site selection and ally effects](../web/tales14.js#L116) reserve reachable cells, respect earlier landmarks and avoid forced tasks. A choice changes support on revisits and at the next location. Some communities remove hazards, others chart resources. The maritime allies help with crossings and hazards, the pack can grant a short ward or mark enemies, and treasury contacts reveal hidden loot or targets.
- [Validation](../web/tales14.js#L156) checks optional progress and board state. [Actions](../web/tales14.js#L181) check site, visibility, order and solution, credit 40 XP once per chapter and prevent duplicate rewards. Clues survive a change of journey. The in-progress puzzle is saved with the active journey. A journey from an earlier version can finish without new landmarks.
- [Quest book and field guidance](../web/tales14.js#L225) preserve player choice. [City banners](../web/tales14.js#L366) grow with decisions without consuming a city plot. [3D field sites](../web/tales14.js#L387) are visible within explored ground.

## Critique and correction

1. A first UI pass reused the older clue panel class. An existing strict selector found two field panels. Isolated the Roadside panel, reran the previous UI test and then addressed the same issue in the journal after the pilot exposed six summary targets.
2. Screenshots showed the previous reward banner hiding a new case when sessions were staged back to back. Added a failing overlap assertion, gave the banner mission dismissal semantics and separated the puzzle's title from its current value. Tightened the short-screen path layout.
3. The first draft repeated the same two benefits and two quantity puzzles could be solved with a single pour. Added arc-specific support, tested both outcomes across all chapters and adjusted all four liquid puzzles. The levels in each can be reached by pouring to capacity without timed input.
4. A first joystick driver tapped during combat cooldown and used up its input budget. A condition-aware driver checks attack readiness. A complete follow-up trace physically crossed the field from the map to the inn, both clues and the verdict using browser touch. The movement script reads coordinates and is not an uncoached player test.

## Verification

Run from the project root with Playwright on NODE_PATH and local Chrome. [Five pass records](tales14-final.log).

| Check | Observed scope |
|---|---|
| `node tests/tales14.cjs` | 400 staged outcomes over 20 sites, 5 risks and four seeded routes. Includes 80 path traces with actual field motion. Checks malformed saves, locked chapters, distance, wrong phase, no duplicate XP, ally effects and revisits. |
| `node tests/tales14-ui.cjs --shots` | Touch interaction through all five chapters of the Mira book with staged positions. Covers the two clue orders across tests, closing, wrong answer, undo, reload, persisted pour state, five puzzle rules, mixed choices, rewards and city colors. |
| `node tests/story11.cjs` | 300 earlier case routes, both existing verdicts and malformed state. |
| `node tests/story11-ui.cjs` | Earlier clue controls at 360 and 320 pixels, progress restore and repeated visit. |
| `node tests/focus11.cjs` | Previously selected tale retains its weight through arrival and return. |
| `node qa/tales14-walk.cjs` | [Optional real-time trace](tales14-walk.log) with a deterministic journey, browser touch, map selection, travel, joystick, encounters and verdict. This is an additional diagnostic outside the packaged test list. |

**Limits.** Several stories share puzzle rules. Geometry and rewards differ but cannot establish distinct hours. On the road the case marker can yield to a nearby foe, existing service, time-critical task or another tracked objective. The field map remains available. A new campaign with a different case is still needed to evaluate the ability to discover these places without coaching. No measured human hours, physical handset or store approval is claimed here.
