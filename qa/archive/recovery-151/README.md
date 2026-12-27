# Supplemental QA archive

This directory preserves 168 additional files recovered during the 15.1 workspace cleanup. Use the [repository root](../../../README.md) for the current APK. The APK and bundle files here are historical test variants and may contain known failures.

The [index](index.csv) records SHA-256 for every additional artifact. Identical files were deduplicated. Portable copies replace workstation paths or require a private key through an environment variable. The folders contain partial snapshots, test tools, generated reports, recordings of failures and extra captures. Keep the historical tools separate from the current build. The [adventure research fragment](Adventure-research.md) is an earlier design input.

## Restore verification

A fresh clone of commit 726077c contained 9,051 tracked files. The [original workspace catalog](../../../docs/Workspace-transfer.csv) matched 5,931 entries using the current tree, previous revisions and [historical archives](https://github.com/EdenLed6/Crownvale/releases/tag/historical-archives). All 24,256 [QA source mappings](../index.csv) matched, including portable log copies. All seven release archives were downloaded and matched their published SHA-256 hashes.

In a disposable working directory, running tools/stage-apk.ps1 verified all 198 APK assets and reproduced the standalone HTML. Rebuilding with android/build.ps1 and the existing private test key produced SHA-256 72e0f4d0144cd48ba47694ff3b29ab4e76a41a285cf8837b7581f93c28233757. All four focused suites passed with `node tools/check91.cjs city151 field151 combat151 settings151`.

The private Android test key remains external. Building with a different key changes the signature and prevents an in-place upgrade. Emulator disks, local credentials, disposable tooling and caches are excluded.
