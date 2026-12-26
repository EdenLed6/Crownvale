# Crownvale 14.0 | Regional combat review

## What a player sees

- The first two encounters to compare in a region are the ordinary and adapted forms of a species. Adaptations carry different jaws, pauldrons, fins, horns, mantles or spines. Their charge poses use the combat timer and honor reduced motion [web/foes14.js:140](../web/foes14.js#L140), [web/foes14.js:152](../web/foes14.js#L152).
- A marked attack locks on the place where the player stood. Leave the red ground before impact to expose the attacker. A successful timed dodge still uses the original weapon system. An ordinary sidestep grants no free immunity or dodge credit [web/foes14.js:20](../web/foes14.js#L20), [web/bestiary.js:150](../web/bestiary.js#L150), [web/bestiary.js:272](../web/bestiary.js#L272). [Example attack](foes14-rake.png).
- A Warden handoff now describes the first-win relic and steel, or repeat steel, instead of asking the player to repeat already completed work. The existing pause previews how to reach the star and counter. The normal dodge remains available. [web/journey41.js:58](../web/journey41.js#L58), [web/foes14.js:5](../web/foes14.js#L5), [phone](foes14-ward-360.png), [landscape](foes14-ward-568.png).
- Successful revisits rotate three patrol slots independently of real dates. Over 17 successive revisits all 50 regular forms are offered on that region's maps. The initial layout, migration rules, additional random foes, two Wardens and risk options remain. A player who avoids or never finds an enemy will not necessarily fight every form [web/expanse.js:106](../web/expanse.js#L106).

## Critique, corrections and tests

1. The first test [found no locked opener](foes14-before.log). The new coverage then found an equal positional mesh fingerprint for the mage and wraith in Ossuary. A split mantle differentiates their outlines [web/bestiary.js:380](../web/bestiary.js#L380). The [anticipation check](foes14-anticipation-before.log) exposed a shared charge animation. The replacement uses poses baked into the current rig, with no extra skinned actors or changing hitboxes.
2. A first random repeat sample offered only [44 of 50 forms](foes14-repeat-before.log). A stride coprime to 50 now advances the three reserved slots on a successful return. Added migration and duplicate checks. No extra reward, calendar dependency or completion gate was added.
3. The initial [handoff lacked a star preview](foes14-guide-before.log). After adding the preview, reading the phone image revealed that the Warden prompt still named completed lantern work. Added a [failing objective regression](foes14-objective-before.log) before correcting the prompt and retesting it.
4. The underlying 45 mutant footprints are variations on **nine** motifs across five species slots. Each uses the original species' attack effect, movement, reach and following actions. Claims are limited to 50 distinct regular geometry fingerprints in each region, with shared anatomy and motifs. Perceptual recognition by players remains unverified. No new playtime is claimed from counts.

## Commands and evidence

Run at the project root with Playwright on NODE_PATH and Chrome available.

| Command | Outcome |
|---|---|
| `node tests/foes14.cjs` | [1,000 model instances](foes14-check.log), 4,500 staged attacks, 3,600 side-step openings, 13,500 rendered ray checks, 20 saved windups and 340 generated revisits. |
| `node tests/foes14-ui.cjs --shots` | [Four phone layouts](foes14-ui.log), paused guide, live touch on a Warden star and strike, incoming damage during Auto and manual Stop. Browser controls on prepared saves. |
| `node tests/route91.cjs` | [162 seeded runs](foes14-route91.log), 190 room transitions, 373 damage events, 85 deaths with deliberately weak equipment, four deliberate stops without a safe trail, zero reported route faults. |
| `node tests/combat91.cjs` | [Damage parity](foes14-combat91.log) for manual, Auto and explicit dodge in a dungeon, hunt and field with Assist off and on. One manual tap on Auto in Briarwood took 108 HP to 80 before the boss. |
| `node tests/combat11-ui.cjs` | [240 cancel, slip and committed counter groups](foes14-final-combat11-ui.log), four boss handoffs and both audio hits. |
| `node tests/duels43.cjs` | [40 Warden sequences](foes14-duels43.log), ten star patterns and 12,000 ray checks. |
| `node tests/run41.cjs` | [32 layouts](foes14-run41.log), stopping, chest reservation, handoff, complete return. |
| `node tests/expanse23.cjs` and `node tests/seasons5.cjs` | [1,000 connected layouts](foes14-final-expanse23.log), [seasonal placement, save and return](foes14-final-seasons5.log). |
| `node tests/frontier43.cjs` | [13,168 tiles and 27,532 walking steps](foes14-final-frontier43.log) with 23 scouting runs. |
| `node tests/fieldplay28.cjs` | [All four offline contracts](foes14-final-fieldplay28.log) completed through browser touch after importing early and late saves. Timed travel, reload after the first site, award and persistence verified. In total, 110 movement taps, 128 attacks, 17 evades, 14 abilities and 13 site interactions. [Late map](foes14-live-map12.png), [field](foes14-live-field4.png), [samples](foes14-live.jsonl). |

**Pacing risk.** The last recorded contract alone used 54 attack taps, compared with 14 in the first. Both were played by the same decision script with different gear and progression. Test late play with a human using held strike and star counterplay before drawing a conclusion about difficulty. The final-run browser cache was loaded before the last visual windup polish. The current [handoff and touch test](foes14-final-foes14-ui.log) and [route retest](foes14-final-route91.log) passed after that change.

These checks use the development tree and existing browser QA fixtures. The packaged-build report is a separate record. The remaining checks are physical touch latency, sustained handset performance, readability of overlapping warnings and unaided recognition. A four-stop sample does not guarantee navigation on every procedural map.
