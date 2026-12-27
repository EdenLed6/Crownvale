# 17.8 - Kingdom progression and field research

The Research header now offers **Field arts**. Five connected pairs explain why a discovery matters and which finished building activates it. Tap an art to inspect that discovery in its original tree. The six schools, 120 study IDs, costs, timers, pinning, prerequisites and original benefits remain. No new save field is needed for these perks. The highest finished building of a type counts. Extra copies do not multiply a perk.

| Branch | Building | Basic benefit | Research + level | Field perk | One use on the optional expedition |
|---|---|---|---|---|---|
| Warfare | Barracks | Ash Keep extra guard | Shield wall 2 | Free wolf passage | Call guards |
| Warfare | Smithy | +5% melee against foes below half HP | Pikes 3 | +10% all weapons below half HP, replaces +5% | None |
| Architecture | Watchtower | Beast Sign extra attempt | Arches 2 | Free rockslide passage | Send hounds |
| Architecture | Cartographer | Preview first walking obstacle | Rope work 3 | Free crossings at oaks and ferries | None |
| Exploration | Stables | Broken Axle extra attempt | Waystones 2 | Free mule crossing, ride time multiplied by 0.8 and rounded to seconds | Scout route |
| Exploration | Archive | Sky Vault extra attempt | Ancient script 6 | Pick margin +2 degrees and reduced wear | Read tablet |
| Alchemy | Alchemist | Thorn Maze extra attempt | Wards 2 | Free thorns passage, one extra tonic per Sunmint batch | Ward grove |
| Alchemy | Infirmary | Last Shaft +30 active seconds | Field tents 3 | Heal 10% max HP on arrival, capped at max and never revive | Brace +20 seconds |
| Diplomacy | Tavern | Cold Hearth extra attempt | Stalls 2 | Feed hungry scouts for free | Consult records |
| Diplomacy | Bazaar | Salt Convoy extra guard | Waybills 3 | Free toll gates | Shield +2 |

The numbers in the fourth column refer to building level. Unlocks are optional. Spending research on a trade or military fork changes which shortcuts and expedition interventions are available. Study support is captured when the optional expedition starts. Finishing another research job on the road does not refill a spent support action.

## Implementation evidence

- Eligibility and discipline mapping in web/town179.js:4-45. Inspection and title controls in web/town179.js:46-90, web/hall.js:74 and web/domain-ui.js:19.
- Travel timing, charges, preview and recovery in web/travel.js:20,66-82,100. The walking stage count and the first walk rule stay unchanged.
- Combat in web/battle5.js:94. Sunmint in web/industry174.js:37. Lock training in web/realm.js:38.
- Optional support snapshot and action use in web/roads179.js under installRoad179, roadCard179 and roadAction179.

## QA

Run with Node and Chrome plus Playwright in NODE_PATH. To capture the attached screenshots set SHOTS179 to qa/179.

- node tests/town179.cjs first failed on absent Field arts. A second mobile pass caught a missing Research title and a three-pixel overflow from the inherited close-button touch area. The final run passed five branches, ten unlocks, eight crossing prices, eight saved support actions, four touch layouts and weapon, tonic, triage and cipher gates. It taps the free oak crossing, checks HP and travel progress, and switches back to the Academy upgrade tab.
- node tests/research31.cjs passed 121 legacy save prefixes, both paths in 24 forks and 120 discoveries.
- node tests/battle5.cjs passed 31 combat and state assertions, tactical controls, save resume and ten layouts.
- node tests/industry174.cjs passed 48 sources, three chains, caps, adjacency, payment and three phone sizes.

[Branches](179/town-research.png) | [Upgrade card](179/town-building.png) | [Road choice](179/town-crossing.png) | [Academy at 320 px](179/town-academy.png)

**Limits** Chrome touch emulation and seeded saves verify mechanics, not physical-device feel or long-term enjoyment. At full mastery all eight ordinary walking hazards offer free shortcuts. The cost is paid through kingdom investment. This may reduce late-game travel tension. A free passage still requires choosing the shortcut. The rope perk applies to existing walking obstacles, without a new dungeon entrance or cave map. The Smithy modifier is automatic and situational. There is no separate modification inventory.
