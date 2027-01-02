# Crownvale

An offline, Android-first 3D kingdom RPG. Build a city, take expeditions, solve local mysteries and defend the border towns.

**Android 29.0 playtest** · [Download APK](https://github.com/EdenLed6/Crownvale/raw/refs/heads/main/Crownvale-29.0.apk) · [Download ZIP](https://github.com/EdenLed6/Crownvale/raw/refs/heads/main/Crownvale-29.0-Android.zip) · [World menu comparisons and QA](qa/Review-29.0.md)

**World in 29.0**. The main World map and destination previews follow 26.0. Tap Briarwood for the dungeon or its inn. For the five newer missions, open World > Tales > Briarwood stories. Choose a landmark, then walk or ride. Use the stick or tap terrain to move. The upper action changes with the object in reach. Tap the goal to pause. First endings leave keepsakes at Highkeep and appear under Journal > Completed. Replays preserve your original decision.

**Other adventures**. For the existing Hearth Inn investigation, choose World > Tales > The empty bed. Find recruited companions in World > Companions. For a short challenge, tap World > Oaths > Local challenges and pick an unlocked region. Bell stars are under Trials after chapter 10. After chapter 2, select an episode in Sagas to choose a short mission or a full expedition for the same progress. Only one short mission can be active. Closing it saves your moves. Switching mid-mission asks before restarting it.

**First shift**. Tap the Windmill to send a baker. Place a Sawmill in Build, save the city and tap its clock. In **Work > Assign or move workers**, tap the baker and choose the Sawmill to join the builders. Its construction time drops while the Windmill returns to five-minute batches. A project keeps its last builder. In larger cities, search Upgrades by building, resource or worker.

**On the walls and beyond**. Tap a wall or open Wall guards at Highkeep. The ring marks where the pikeman can strike. On the world map, select a quest to distinguish its route from another job at the same destination. Look for a new challenge when you revisit a cleared wilderness.

Open World > Realm > Briarwood and tap **The Brindle Inn** to start The Lantern Road. Tap the map inside the inn for a wider view. Your first crossing lights a lamp at Highkeep. Open Kingdom > Court to decide who gets the grain barge.

Try World > Frontiers > Alderfall > Foxglove Ford for a turn-based escape. To start a trade route, open Highkeep > Upgrade > Street fairs. Visit residents directly from Kingdom.

Tap Highkeep and meet a resident. After two chapters or a region clear, try World > Frontiers > Alderfall > The missing names. Watch the field map for a gold excavation mark.

Open World > Quests. Tap a place to preview it, or Take & track to follow the quest. In Briarwood, choose Pale King for the hunt or Pack Leader for the dungeon. Under Frontiers, expand an optional expedition and use its own Prepare button. Follow the mint diamond and tap the field map near a site. Return alive to improve its landmark.

Research > Field arts pairs discoveries with buildings. Work > Production puts crews on shift. Hold Strike on a foe to charge a manual hit. Match three pieces of the weapon family to halve the extra stamina cost.

Bring Sunmint home from Briarwood. Use Work > Supplies to turn it into tonics and begin The Last Lantern. Pick a side in Kingdom > Great works, then prove your choice in the field. At a regional warden, move to the mint diamond before the blow lands and strike back.

The gold outline follows the current objective through the opening. Journal puts the primary task first. At Briarwood, choose Pale King for the special hunt or Pack Leader for a normal dungeon. Work > Production assigns bakers, sawyers and masons. They earn supplies on a victorious return.

In Work, compare Housing and Highkeep to see how many workers you can support. In Journal, track a primary goal and pin up to three others. Follow the gold diamond on the world map.

Try Kingdom > Border towns > Defend Highkeep. Open Work for daily supplies and crews. Existing kingdoms retain Classic speed until you choose Enable timed work.

The existing Android app is `games.crownvale.realm`, version code 40. Back up the current kingdom in Settings > Your save before updating. Install the APK over the existing app to preserve its local storage. If Android refuses an update, first check the signing certificate. Uninstalling can delete progress.

## Development

| Area | Start here |
| --- | --- |
| Game | [Web source](web), [single-file offline game](Crownvale.html), [design notes](docs) |
| Android | [Build prerequisites](android/README.md), [current APK and unsigned staging bundle](release/android), [launcher](android/RealmActivity.java) |
| iOS | [Native source preview and Mac instructions](ios/README.md). The bundled iOS preview is an earlier build. |
| Account experiments | [Local prototype](accounts12), [design and limitations](docs/Accounts-12.0.md) |
| Assets | [Original audio](audio-originals), [store materials](store) |
| QA | [29.0 review](qa/Review-29.0.md), [28.0 review](qa/Review-28.0.md), [27.0 review](qa/Review-27.0.md), [26.0 review](qa/Review-26.0.md), [25.1 review](qa/Review-25.1.md), [25.0 review](qa/Review-25.0.md), [25.0 checks](qa/checks250.csv), [24.0 review](qa/Review-24.0.md), [24.0 checks](qa/checks240.csv), [23.9 review](qa/Review-23.9.md), [23.9 checks](qa/checks239.csv), [22.9 review](qa/Review-22.9.md), [22.9 checks](qa/checks229.csv), [21.9 review](qa/Review-21.9.md), [21.9 test matrix](qa/checks219.csv), [20.9 review](qa/Review-20.9.md), [20.9 test matrix](qa/checks209.csv), [19.0 review](qa/Review-19.0.md), [19.0 test matrix](qa/checks190.csv), [18.10 review](qa/Review-18.10.md), [18.10 test matrix](qa/checks1810.csv), [18.9 review](qa/Review-18.9.md), [18.9 test matrix](qa/checks189.csv), [17.9 review](qa/Review-17.9.md), [17.9 test matrix](qa/checks179.csv), [17.5 review](qa/Review-17.5.md), [17.5 test matrix](qa/checks175.csv), [17.4 review](qa/Review-17.4.md), [17.4 test matrix](qa/checks174.csv), [17.0 review](qa/Review-17.0.md), [17.0 test matrix](qa/checks17.csv), [16.1 review](qa/Review-16.1.md), [16.1 test matrix](qa/checks161.csv), [16.0 review](qa/Review-16.0.md), [16.0 test matrix](qa/checks16.csv), [15.1 review](qa/Review-15.1.md), [15.1 test matrix](qa/checks151.csv), [15.0 review](qa/Review-15.0.md), [test matrix](qa/checks15.csv), [14.0 UX audit](qa/UX-Audit-14/Crownvale-14-UX-Audit.md), [screenshots and logs](qa/evidence), [earlier QA file index](qa/archive/index.csv) |
| History | [Original README](docs/Original-README.md), versioned backups in the repository and [large archive downloads](https://github.com/EdenLed6/Crownvale/releases/tag/historical-archives) |
| Integrity | [Workspace transfer manifest](docs/Workspace-transfer.csv), [archive SHA-256](docs/Archive-checksums.sha256) |

Run these from the project root with Node, PowerShell 7 and the [Android toolchain](android/README.md) configured. Browser tests use Chrome and Playwright.

```powershell
node tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
```

Use `./verify.ps1` for the full project checks. Run tests in a disposable checkout because some generate or replace QA files. The test matrix separates the initial suite from follow-up checks. A blank cell indicates a suite was not run on that candidate.

## Scope and access

The repository includes historical Android builds, scripted test saves, offline assets, source snapshots and QA captures. Download only the current version for play. Large older ZIPs are attached to the [historical archive](https://github.com/EdenLed6/Crownvale/releases/tag/historical-archives). The unversioned Crownvale.zip there has a 7.0 Android manifest.

Android signing material, emulator images, SDKs, local credentials and disposable tool caches are excluded. A new local debug key cannot update an existing installation signed with a different key. Keep the original signer in secure storage. The unsigned AAB is a staging artifact. No store publication or live account deployment is included.

The QA folder contains earlier failures as well as their follow-up evidence. Historical paths and commands may refer to the original working environment. The game's bundled third-party credits and license notices are retained.
