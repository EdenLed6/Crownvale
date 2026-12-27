# 18.5 | Weapon growth and combat review

## Player path

- Craft > Arms. Search by style, family or item. Hazel Arc is one of three crossbows. Compare its rotatable model with the dressed hero. Hero > Weapon shows the same piece, the active move and marks on that item. See web/hall.js:281-318, web/hero.js:640-651, web/atelier12.js:75-76,123-128,199-205.
- Hold Strike against a reachable foe. Keep enough stamina for Brace. Damage interrupts charging. Only a manual power hit can activate the equipped technique. Auto still deals basic damage. A projectile must land. See web/arms179.js:66-117, web/hunt.js:44-66, web/hero.js:450-463.
- Win, kill at least one enemy and come home with the weapon. The first distinct route unlocks a choice in Hero. A second reduces charge cost by one stamina. The third improves both moves. Wins in the same place do not stack. A death, failed trial or missed shot awards nothing. Salvaging destroys the marks, with a warning. See web/hero189.js:21-45,101-128, web/game.js:280,320 and web/hero.js:769.

| Style | First move | Alternate |
| --- | --- | --- |
| Vanguard | Ward halves incoming damage | Riposte opens a counter window |
| Cleaver | Rend exposes a group | Stagger delays recovery |
| Pikeman | Pin slows movement | Skewer exposes a single target |
| Ranger | Focus refunds stamina from 4 m | Volley grants haste |
| Nightblade | Vanish resets Dodge | Flurry accelerates attacks |
| Alchemist | Salve heals where allowed | Distil reduces skill cooldowns |
| Arbalist | Breach breaks shell and exposes | Tether slows a target |
| Beast keeper | Howl slows a pack | Scout extends reach |

These are eight styles built on the existing six weapon families. Each of 45 weapons has one style. The antler staff uses a pack effect. It does not summon a separate companion. See web/hero189.js:3-18,55-94.

## Counterplay

Tier 3+ regional enemies adapt a later tell to distance, movement and body. Wardens react from phase two. Example: keep moving away from a heavy attacker and step sideways when it charges. Up close the same foe can guard or quake. The response keeps the normal shape, gives at least 1.15 seconds of warning and yields to terrain, duels and coordinated attacks. See web/hero189.js:147-162, web/bestiary.js:259-288 and web/hunt.js:122-124.

## Reproducible checks

Run in the working copy with Playwright and Chrome installed.

~~~powershell
$env:SHOTS189='qa/189'
node tests/hero189.cjs
node tests/arms179.cjs
node tests/regalia13.cjs
~~~

- Passed Chrome touch input and fixtures. All 45 weapons, 16 effects, 120 counter encounters, a charged bolt, in-flight restore and a miss, distinct-route credit, invalid save rejection, tuning persisted after reload. Layouts 320x480, 360x780, 393x852 and 640x320. The tests use prepared saves, scripted controls and simulated steps.
- Review found recipe prices displaced on an earned pattern. Moved that hint below costs and passed regalia13. A failed trial originally counted as a victory. Reproduced with the medal test, switched to the shared victory check and passed. Added a mechanical reward at mark two after reviewing progression.
- Additional targeted passes with `node tests/<name>.cjs` for gear4, hero15-ui, hero15-protection, atelier12, combat174, bestiary23, duels43, foes14, tactics7, combat42, hero, hero27, hero-balance and combat. The legacy hero-ui suite needs the packed HTML and belongs in the packaged run.
- [Hero](189/hero-bag.png) | [Tuning](189/hero-weapon.png) | [Craft](189/hero-forge.png) | [Charge](189/hero-strike.png). These are Chrome captures. They do not establish physical phone performance or 200 hours of enjoyment.
