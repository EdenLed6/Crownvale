$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
. ./tools/node.ps1
$exe = Find-CrownvaleNode
$modules = Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
if (Test-Path "$modules/playwright") { $env:NODE_PATH = $modules }
foreach ($file in Get-ChildItem web -Filter '*.js') {
    & $exe --check $file.FullName
    if ($LASTEXITCODE) { throw "Syntax error in $file" }
}
foreach ($script in 'tools/pack.cjs','tests/gestures27.cjs','tests/pointer27.cjs','tests/restore27.cjs','tests/play27.cjs','tests/edges27.cjs','tests/hero27.cjs','tests/world27.cjs','tests/city27.cjs','tests/context26.cjs','tests/durable26.cjs','tests/render26.cjs','tests/control26.cjs','tests/audio26.cjs','tests/cache26.cjs','tests/wild26.cjs','tests/combat26.cjs','tests/town26.cjs','tests/input25.cjs','tests/pins25.cjs','tests/arrival25.cjs','tests/maps25.cjs','tests/sweep25.cjs','tests/scene25.cjs','tests/briefs25.cjs','tests/reward25.cjs','tests/city25.cjs','tests/menus25.cjs','tests/field25.cjs','tests/rules.cjs','tests/city.cjs','tests/combat.cjs','tests/oaths.cjs','tests/dungeon.cjs','tests/wild.cjs','tests/empire.cjs','tests/dominion.cjs','tests/vaults.cjs','tests/roads.cjs','tests/sagas.cjs','tests/hero.cjs','tests/year.cjs','tests/hero-balance.cjs','tests/architecture.cjs','tests/build24.cjs','tests/combat24.cjs','tests/management24.cjs','tests/session24.cjs','tests/lantern24.cjs','tests/stations23.cjs','tests/editor23.cjs','tests/bestiary23.cjs','tests/targets23.cjs','tests/world23.cjs','tests/expanse23.cjs','tests/life22.cjs','tests/editor22.cjs','tests/atlas22.cjs','tests/travel22.cjs','tests/resume22.cjs','tests/facades.cjs','tests/performance.cjs','tests/frontiers.cjs','tests/return21.cjs','tests/roaming21.cjs','tests/hall21.cjs','tests/target21.cjs','tests/kit21.cjs','tests/sound21.cjs','tests/variety.cjs','tests/pacing21.cjs','tests/realm-ui.cjs','tests/sagas-ui.cjs','tests/hero-ui.cjs','tests/layout.cjs','tests/puzzles.cjs','tests/city-ui.cjs','tests/touch-city.cjs','tests/flows.cjs','tests/outdoor.cjs','tests/mobile.cjs') {
    if ($script -eq 'tests/variety.cjs') { & $exe $script --touch }
    else { & $exe $script }
    if ($LASTEXITCODE) { throw "Failed $script" }
}
& ./android/test.ps1
& ./android/build.ps1
& ./android/bundle.ps1 -CheckUniversal
Copy-Item -LiteralPath ./Crownvale.apk -Destination ./release/android/Crownvale.apk
Write-Output 'Crownvale verification complete.'
