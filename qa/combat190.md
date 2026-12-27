# 19.0 combat QA

## What the player can do

At Risk 4 and 5, the first terrain attack of a regional boss phase can leave a second danger zone at the hero's feet. Below 65% boss health there is one follow-up. Below 30% there can be two. The second locks onto the hero again. The attack has a visible footprint, a short name, a count, and a movement prompt. Step out or time a dodge or parry. After avoiding a hit, use the existing Strike button on the boss when it shows **Interrupt!**. Landing the attack cancels the remaining blasts. After the final blast the button offers **+25%** instead. Ranged attacks have to arrive in time. No setup menu is required.

- The eight tile arrangements form 40 distinct ordered sequences, one per regional warden. These are combinations of eight patterns, not 40 separate encounter designs. Risk 1 to 3 and underground encounters skip this escalation. See `web/combat190.js:4-34,69-96`, `web/bestiary.js:224-228,257-264`.
- The first warning lasts 1.62 seconds at Risk 4 and 1.46 at Risk 5. The next lasts 1.28 seconds. Force before mitigation is 44% then 33% of the boss's base damage. Nearby visible guards can move to screen their boss. See `web/combat190.js:69-106` and `web/bestiary.js:288`.
- Avoiding a hit manually clears attack cooldown and extends reach. A successful counter adds 25% to the attack before target modifiers. Sword grants a ward, axe exposes the boss, spear slows nearby ordinary foes, bow refreshes Dodge, knives grant haste, staff restores up to 16 stamina. See `web/combat190.js:77-85,107-125`, `web/hero.js:24-30,62,450-465`.
- Strike shows both text and a ring. The movement cue accounts for an active guard or Dodge cooldown. See `web/arms179.js:123-127`, `web/combat190.css:1-9`, `web/hunt.js:125-128`.

[360 x 780 touch test, active interrupt](../evidence/19.0/combat-interrupt.png)

## Reproduction and results

Run from the repository root with Node, Playwright and Chrome. `CROWNVALE_QA_INDEX` can point to a staged index. `SHOTS190` optionally sets the screenshot directory.

```powershell
node tests/combat190.cjs
(Get-Content -Raw tests/combat190.cjs).Replace('phase,tier=5','phase,tier=4') | node -
```

The second command runs an additional Risk 4 parameter sweep in memory. The separate saved touch fixture stays at Risk 5. Both passed.

| Surface fixture | Sequences | Follow-up contacts | Mesh ray checks | Stationary Auto loss | Perfect manual loss |
| --- | ---: | ---: | ---: | ---: | ---: |
| Risk 4 | 40 | 120 | 9,720 | 23,827 | 0 |
| Risk 5 | 40 | 120 | 9,720 | 45,472 | 0 |

Each row covers 80 phase openings on a flat revealed grid with a synthetic 5,000 HP pool. Auto is a stationary target with the Auto flag set. Manual uses scripted perfect guard timing then a counter with all six weapon families represented. Loss totals include the initial ward and all subsequent hits. These are bounds on incoming damage in isolated sequences. They do not measure typical player damage, end-to-end Auto win rates, retention, or human reaction time. See `tests/combat190.cjs:11-78`.

## Review and regression checks

- Initial reproduction failed on the absent second-phase attack. Mesh raycasts now agree with collision for each sampled footprint. Fog cancels pending pulses. The test rejects invalid pulse indices and force values.
- The existing buff badge covered the interrupt label. The test checks the rendered pseudo-element and taps Strike on a reloaded save. The restored boss loses health, recovers instead of attacking, and the resulting state validates. See `tests/combat190.cjs:101-130`.
- The first cue suggested Dodge while it was recharging. Regression covers cooldown, available Dodge and active guard at `tests/combat190.cjs:89-92`.
- Retreating underground during a pulse invalidated the save. Entering a cave now clears the surface pulse and reply timer at `web/expeditions6.js:113`. Regression at `tests/combat190.cjs:113-115`.
- A fatal ranged counter could autosave a finished projectile with a pending counter flag. Impact clears that flag before awarding the kill at `web/hero.js:458-460`. Regression at `tests/combat190.cjs:80-86` validates the weapon state inside the save callback.
- Adjacent checks passed. The opening pack test recorded 108 HP after a scripted skilled win and a loss under Auto. The damage parity check measured identical manual and Auto damage in dungeon, hunt and field with assistance on and off. Cave QA passed 360 runs and three phone layouts.

```powershell
foreach ($name in 'duels43','combat174','combat42','arms179','hero189','battle5','bestiary23','tactics7','battle10-wall','combat91','combat151','combat24','combat','expeditions6','field9') {
  node "tests/$name.cjs"
  if ($LASTEXITCODE) { throw "Failed $name" }
}
```

## Remaining playtest questions

This pass used desktop Chrome with mobile touch emulation and visual inspection. The touch fixture starts from a constructed mid-fight save. Real-device frame pacing, visual clarity on irregular terrain, successful timing rates with a full group of guards and long-session enjoyment require player observation. In particular, compare ranged and melee interrupt rates before deciding whether the travel time of a projectile warrants an earlier cue.
