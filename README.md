# Crownvale

An offline, Android-first 3D kingdom RPG. Build a city, take expeditions, solve local mysteries and defend the border towns.

**Android 17.5 playtest** · [Download APK](https://github.com/EdenLed6/Crownvale/raw/refs/heads/main/Crownvale-17.5.apk) · [Download ZIP](https://github.com/EdenLed6/Crownvale/raw/refs/heads/main/Crownvale-17.5-Android.zip) · [Play guide and QA](qa/Review-17.5.md)

Open World to see the tracked region. One caption shows the current map objective. Tap Quests for Active, Available or Completed, then use the crosshair on a location to preview it. Your Journal selection stays in place. In Briarwood, choose the Pale King hunt or the Pack Leader dungeon to match the task.

Bring Sunmint home from Briarwood. Use Work > Supplies to turn it into tonics and begin The Last Lantern. Pick a side in Kingdom > Great works, then prove your choice in the field. At a regional warden, move to the mint diamond before the blow lands and strike back.

The gold outline follows the current objective through the opening. Journal puts the primary task first. At Briarwood, choose Pale King for the special hunt or Pack Leader for a normal dungeon. Work > Production assigns bakers, sawyers and masons. They earn supplies on a victorious return.

In Work, compare Housing and Highkeep to see how many workers you can support. In Journal, track a primary goal and pin up to three others. Follow the gold diamond on the world map.

Try Kingdom > Border towns > Defend Highkeep. Open Work for daily supplies and crews. Existing kingdoms retain Classic speed until you choose Enable timed work.

The existing Android app is `games.crownvale.realm`, version code 39. Back up the current kingdom in Settings > Your save before updating. Install the APK over the existing app to preserve its local storage. If Android refuses an update, first check the signing certificate. Uninstalling can delete progress.

## Development

| Area | Start here |
| --- | --- |
| Game | [Web source](web), [single-file offline game](Crownvale.html), [design notes](docs) |
| Android | [Build prerequisites](android/README.md), [current APK and unsigned staging bundle](release/android), [launcher](android/RealmActivity.java) |
| iOS | [Native source preview and Mac instructions](ios/README.md). The bundled iOS preview is an earlier build. |
| Account experiments | [Local prototype](accounts12), [design and limitations](docs/Accounts-12.0.md) |
| Assets | [Original audio](audio-originals), [store materials](store) |
| QA | [17.5 review](qa/Review-17.5.md), [17.5 test matrix](qa/checks175.csv), [17.4 review](qa/Review-17.4.md), [17.4 test matrix](qa/checks174.csv), [17.0 review](qa/Review-17.0.md), [17.0 test matrix](qa/checks17.csv), [16.1 review](qa/Review-16.1.md), [16.1 test matrix](qa/checks161.csv), [16.0 review](qa/Review-16.0.md), [16.0 test matrix](qa/checks16.csv), [15.1 review](qa/Review-15.1.md), [15.1 test matrix](qa/checks151.csv), [15.0 review](qa/Review-15.0.md), [test matrix](qa/checks15.csv), [14.0 UX audit](qa/UX-Audit-14/Crownvale-14-UX-Audit.md), [screenshots and logs](qa/evidence), [earlier QA file index](qa/archive/index.csv) |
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
