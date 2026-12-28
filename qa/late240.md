# Crownvale 24.0 | Kingdom decisions

## What the player sees

- **Great Works.** A [320 px screen](evidence/24.0/late24-work320.png) now fits the district, target, current benefit, destination and Track survey. The survey remains active until a plan is secured. The [returned plan](evidence/24.0/late24-plan.png) opens its requirements and names a blocker on the build button. The [landscape view](evidence/24.0/late24-work568.png) uses two columns. The [390 px](evidence/24.0/late24-work390.png) and [412 px](evidence/24.0/late24-work412.png) views keep the skyline. Pacts, Night watch and tint controls remain below the work. [Work board](../web/works13.js#L268-L294) and [stage indicators](../web/late240.js#L25-L35).
- **Court.** Open a [petition](evidence/24.0/late24-court.png) to see the three offers before the map and history. Selecting one previews effects for each house. Cancel drops the selection without paying. The seal shows the exact payment or [missing gold](evidence/24.0/late24-insufficient.png). [Choice and confirmation](../web/court219.js#L114-L145) and [cost](../web/late240.js#L14-L23).
- **Guilds.** Each action sits below the ingredient it handles. Expand [After a win](evidence/24.0/late24-guild.png) to inspect next-turn quantities. The preview applies the live turn rules to a copy of the order book. The apprentice's item uses a small illustration instead of filling the panel. [Production](../web/guild219.js#L115-L164) and [preview](../web/late240.js#L4-L12).
- **Companions.** [Portrait, objective, destination and Travel with](evidence/24.0/late24-companion.png) come before passive abilities and memories. Story text is available inline. A companion switch names the outgoing leader. Rest in town reverses the assignment. [Companion view](../web/bonds13.js#L183-L219).

## Verification

1. The [new test](../tests/late240.cjs) reproduced the original hidden Track action at 320 x 568. A second pass found a landscape width overflow. Visual inspection caught an empty completed-step icon and tracking that implied a completed survey. The last pass checked cancellation, hover, keyboard activation and Back.
2. `node tests/late240.cjs` passed four phone layouts, affordability and cancellation, survey tracking, replacement cancellation, guild forecast immutability, companion assignment and recall. Additional layout checks covered 20 projects at three staged ranks across four widths. Those 240 rendered states are layout fixtures.
3. Separate source runs of `node tests/<name>.cjs` passed for `court219`, `guild219`, `works13`, `bonds13`, `experience15`, `watch13`, `living174`, `score219` and `town239` during development.

The screenshots use Chromium with emulated mobile touch. Some fixtures prepare a pending petition or a recovered plan. Test comprehension without prompting a newcomer. Can they identify the payment before sealing, predict what the next win changes, spot the remaining building requirement and identify who travels? The forecast assumes a qualifying expedition win with unchanged workshop availability. These changes retain the existing rules and story outcomes.
