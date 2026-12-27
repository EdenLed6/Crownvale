param([Parameter(Mandatory)][string]$tag)
$ErrorActionPreference="Stop"
$root=Get-Location
$dir=Join-Path $PSScriptRoot $tag
New-Item -ItemType Directory "$dir/backup-v2.0","$dir/qa","$dir/android" |Out-Null
foreach($file in 'tools','tests','web','ios','verify.ps1'){Copy-Item -LiteralPath $file -Destination $dir -Recurse}
Copy-Item -Path 'backup-v2.0/Crownvale.html' -Destination "$dir/backup-v2.0"
Copy-Item -Path qa/*.json -Destination "$dir/qa"
foreach($file in (Get-ChildItem android -Exclude .build)){Copy-Item -LiteralPath $file.FullName -Destination "$dir/android" -Recurse}
Push-Location $dir
try{
node tools/pack.cjs
if($LASTEXITCODE){throw 'pack'}
./android/test.ps1
./android/build.ps1
./tools/stage-apk.ps1 -Destination "$PSScriptRoot/$tag-test"
}finally{Pop-Location}
