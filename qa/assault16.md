# Crownvale 16 | Siege simulation

The new siege uses a temporary snapshot of the actual settlement near Highkeep. The simulation is independent of the formation puzzle. The caller handles campaign rewards, scars, saves, controls and rendering.

## What changes the fight

- [City layout and routing](../web/assault16.js#L21-L95). The battlefield covers a 41 by 41 grid centered on Highkeep. Routes follow roads, avoid river cells without bridges, and consider the cost of breaking through buildings, walls and gates. Guards use friendly gates. Sappers are more willing to breach a wall. Terrain paths are recomputed when a barrier falls.
- [Deployment](../web/assault16.js#L96-L131). Two pikes and one archer form the initial guard. A barracks adds a pike and stables add a mounted defender. Barracks and forge levels boost strength. Highkeep level increases its health. Free hands and housing add repair orders. The snapshot does not charge inventory for emergency repairs.
- [Commands](../web/assault16.js#L140-L187). Rally deploys the guards before battle and calls them to a point during battle. Volley targets a cluster within 3.2 tiles with a ten-second cooldown. An empty target spends nothing. Repair assigns a temporary worker for up to four seconds. Rubble cannot be repaired mid-battle.
- [Combat](../web/assault16.js#L205-L324). Riders close quickly, sappers hit structures harder and archers attack from range. Pikes counter riders. Mounted guards counter archers. Watchtowers and fortresses fire automatically. Shots illustrate hits resolved at release. Fallen guards return between waves. A battle is lost when Highkeep reaches zero. No original city structure is deleted.
- [Save validation](../web/assault16.js#L326-L359). The saved model excludes route caches. Tests compare uninterrupted and JSON-restored fights.

## Results

Run `node tests/assault16.cjs --stress` at the project root. The ordinary suite omits the optional stress sweep.

1. [Fresh kingdom](../tests/assault16.cjs#L63-L66). Idle defenders lost the first attack. A scripted player using volleys and repairs won in 62 simulation seconds.
2. [Prepared kingdom](../tests/assault16.cjs#L24-L78). All 12 attacks were beaten. The six regular fights lasted 70, 44, 76, 51, 60 and 64 simulation seconds. Veteran fights lasted 80, 92, 104, 93, 93 and 94 seconds. This fixture has Highkeep level 4 and three watchtowers. It checks building placement against the plot rules.
3. [Location matters](../tests/assault16.cjs#L79-L108). Swapping the western watchtower with the southern stable turned the Red Quarry victory into a defeat under the same scripted tactics. Guards raised a gate, enemies broke it, and a bridge allowed a river crossing. Damage, worker costs, repair completion, empty volley rejection and unchanged source saves passed.
4. [Optional sweep](../tests/assault16.cjs#L109). Of 56 seeded, varied layouts with deliberately sparse and misplaced defenses, 8 won and 48 lost. None stalled through the 250-second simulation limit. The sweep averaged 0.22 ms per simulated quarter second in Node on the test host. This excludes rendering, audio and camera work.

The first balance pass allowed an unattended victory and very short opening fights. The final pass adjusted enemy groups, volley strength and defender movement. These deterministic runs are useful for comparing layouts and checking reachability. Player win rates, physical phone frame pacing, and unaided understanding still require playtesting.
