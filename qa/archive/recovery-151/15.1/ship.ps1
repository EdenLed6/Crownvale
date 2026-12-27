param([Parameter(Mandatory)][string]$tag,[switch]$Smoke,[switch]$Universal)
$ErrorActionPreference='Stop'
if (!$env:CROWNVALE_DEBUG_KEYSTORE) { throw 'Set CROWNVALE_DEBUG_KEYSTORE to an external private signing key' }
if(!(Test-Path -LiteralPath $env:CROWNVALE_DEBUG_KEYSTORE)){throw 'No signer'}
$dir=Join-Path $PSScriptRoot $tag
New-Item -ItemType Directory -Path "$dir/qa","$dir/backup-v2.0"|Out-Null
foreach($part in 'web','tests','tools','ios','android','verify.ps1','accounts12'){Copy-Item -LiteralPath $part -Destination $dir -Recurse}
Copy-Item -Path 'qa/*.json' -Destination "$dir/qa"
Copy-Item -Path 'backup-v2.0/Crownvale.html' -Destination "$dir/backup-v2.0"
Push-Location $dir
try{
 node tools/pack.cjs
 if($LASTEXITCODE){throw 'pack failed'}
 if($Smoke){./android/test.ps1}
 ./android/build.ps1
 if($Universal){./android/bundle.ps1 -CheckUniversal}
 ./tools/stage-apk.ps1 -Destination "$dir-test"
}finally{Pop-Location}
