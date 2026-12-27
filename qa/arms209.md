# Crownvale 20.9 | Birds and battle orders

## Loadouts

Open Hero and equip a catalog weapon. Sword and staff call a brass owl, axe and bow call a fen kite, spear and knives call a reed jay. A charm takes priority over the weapon. The small bird card shows the effect and its cooldown. Tap to see the source item and matching family. Each of the three kits keeps its own gear. No separate companion assignment is necessary.

- Owl grants one second of Ward. Incoming attacks still deal damage.
- Kite resets the normal attack cooldown. A bow must hit before a second arrow becomes available.
- Jay slows the target and visible nearby enemies for two seconds.
- The first hit on a surviving foe calls the bird. Match a second item to the calling item's family to reduce the interval from nine seconds to six. A killing blow saves the call for another foe.
- The field bird uses three moving meshes. Reduced motion holds it still. These familiars supplement the existing human companions.

[Gear rules, card and effects](../web/arms209.js#L1-L57) · [3D familiar](../web/arms209.js#L58-L91) · [Gear preview](../web/hero.js#L652) · [Battle impact](../web/hunt.js#L79) · [Timing](../web/hero.js#L445) · [Field model](../web/world.js#L759)

## Risk 3 to 5

Below 40% health, a visible surface enemy can retreat to an existing healthy ally who rushes the flank. Slow or expose an enemy to disrupt their maneuver. Each enemy can participate once. Isolation and walls matter. No newly spawned loot or extra attackers.

After the phase opening, surface wardens can use a special order. The third action of phase two and fourth action of phase three use different orders. Their warnings use the normal attack geometry and line of sight. Group volleys take priority.

| Warning | Response | Consequence |
| --- | --- | --- |
| Inside ring | Close the gap | Staying inside exposes the boss and grants haste. Taking the ring hit restores some boss health. |
| Hit to break | Strike before the marked blast lands | Cancel the spell and expose the caster. A missed defense costs stamina. |
| Dodge charge | Avoid or parry the charge | Force a prolonged recovery. A parry stops the lunge. |
| Break the hook | Sidestep or guard | Expose the boss and slow nearby support. A hit calls nearby guards. |

[Reinforcement behavior](../web/arms209.js#L93-L131) · [Orders](../web/arms209.js#L132-L178) · [Attack priority](../web/bestiary.js#L286-L302) · [Strike prompt](../web/arms179.js#L120-L129)

## Verification

Run `node tests/arms209.cjs` from the project root with Playwright available. The optional SHOTS209 directory receives phone viewport PNG captures.

- 675 weapon and charm pairings checked. All six weapon types tested with actual attacks, including projectile delay, companion effects, cooldown, expiry and lethal hits.
- 480 scripted orders across 20 provinces, two wardens, two advanced phases, three risk levels and two response styles. All 240 stationary Auto-flag exposures lost life. All 240 perfectly timed scripted responses avoided damage. This measures a single mechanic under controlled conditions. It does not estimate Auto win rates or human skill.
- 60 seeded surface maps checked for valid saves before and after forcing low-health situations. 36 maps produced a reinforcement pair in this fixture. This is not a natural encounter frequency.
- Browser touch test selected a charm and verified a card at four phone layouts. A prepared Witchlight save resumed mid-spell. Tapping Strike interrupted it and activated the equipped bird. The resulting save passed validation.
- Corrections included a landscape card hidden under the fixed header, a kite effect leaking into subsequent weapon damage checks and a swoop still moving under reduced motion. The tests caught all three. The final kite gives an extra strike opportunity without changing subsequent hit strength.
- Adjacent suites passed with `node tests/<name>.cjs` for arms179, battle5, bestiary23, combat11, combat11-ui, combat24, combat42, combat91, combat151, combat174, combat190, duels43, expanse23, gear4, hero, hero15-protection, hero15-ui, hero189 and hero27. The latter recorded 874 checks and no failures. The standalone interface check passed with `node tests/hero-ui.cjs --source`.

## Remaining player checks

Compare actual interruption rates for arrows and melee, guard legibility on slopes, kit preferences and whether players notice the bird without coaching. Measure physical-device frame time with summoned birds and several active enemies. The source tests do not establish long-term variety, physical-device performance or balance across full campaigns.
