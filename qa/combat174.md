# 17.3 | Warden counterplay

[Touch capture](evidence/17.4/combat174.png) · [Terrain rules](../web/combat42.js#L212-L286) · [Combat timing](../web/bestiary.js#L172-L186) · [Tap targeting](../web/duels43.js#L69-L89)

At a regional warden, watch for a mint diamond inside a circle. Tap it or steer there, hold until the attack lands, then use Strike. The hero's equipped weapon determines the counter art. Red still means danger. Leaving the area or parrying is still possible. No preparation menu was added.

**Where to move** depends on the incoming attack. Cross a lane sideways, move into the center of a hollow attack, flank a cone, clear the edge of a wave or step outside a falling rock. The game checks collision and sight from the original attack aim. A wall can remove the bonus position. The underlying warning and attack still apply. Auto Run gets no new manual reward. The opening dungeon bosses keep their original timings.

| Terrain move | Counter bonus |
| --- | --- |
| Thorn knot or Spore cloud | Recover up to 18 stamina |
| Rockfall or Spear wall | Expose the attacker for 2.8 seconds |
| Rip tide or Black mist | Reset Dodge |
| Gale or Ash rain | Gain 1.1 seconds of haste |
| Ice crack or Sun beam | Slow the attacker for 3.2 seconds |

A correct step opens a 1.9 second window with extended reach and refreshes one [weapon technique](../web/combat42.js#L130-L174). Swords can guard, axes expose, spears pierce, bows pin, knives chain and staves shock. The bonus window does not protect against other attackers. Changing a weapon still requires a town visit.

## Verification

- `node tests/combat174.cjs` initially failed on the missing terrain opening. The passing regression exercises both warden types across 20 regions, phases two and three, all ten terrain attacks and six weapons. It probes 32 points on each marker rim for overlap, checks rendered alignment, terrain-specific rewards, Auto damage, blocked terrain, visibility and a real Chrome touch on a saved and restored encounter. The final Strike consumes the counter window. Regional coverage uses fixture battles. The touch case uses a seeded Witchlight field.
- `node tools/check91.cjs combat42 duels43 combat91 bestiary23 foes14 field25 edges27 hero27` [exposed a detached-renderer case](evidence/17.4/combat-before.txt#L1-L15) in combat42. The renderer now skips an absent journey. `node tests/combat42.cjs` passed after correction. The remaining seven suites passed in the first run.
- These tests verify reachability and mechanics. They do not measure how quickly a new player learns the cue, difficulty balance on physical devices or long-term enjoyment.
