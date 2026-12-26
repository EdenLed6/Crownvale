param([Parameter(Mandatory)][string]$Destination)
$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot/..
try {
    if (Test-Path -LiteralPath $Destination) {throw 'Choose a new QA directory'}
    $out=[IO.Directory]::CreateDirectory($Destination).FullName
    $bundle=[IO.Compression.ZipFile]::OpenRead("$PWD/Crownvale.apk")
    try {
        $web=[IO.Directory]::CreateDirectory("$out/web")
        foreach ($file in $bundle.Entries) {
            if ($file.FullName -match '^assets/([a-zA-Z0-9_.-]+)$') {
                $target=Join-Path $web.FullName $Matches[1]
                [IO.Compression.ZipFileExtensions]::ExtractToFile($file,$target)
                if ((Get-FileHash -LiteralPath $target).Hash -ne (Get-FileHash -LiteralPath "web/$($file.Name)").Hash) {throw $file.Name}
            }
        }
    } finally {$bundle.Dispose()}
    $files=(Get-ChildItem $web.FullName -File).Count
    if ($files -ne (Get-ChildItem web -File).Count) {throw 'Asset mismatch'}
    foreach ($folder in 'tests','tools','ios') {Copy-Item -LiteralPath $folder -Destination $out -Recurse}
    foreach ($folder in 'qa','backup-v2.0','android') {[IO.Directory]::CreateDirectory("$out/$folder")|Out-Null}
    Copy-Item qa/*.json "$out/qa"
    Copy-Item android/AndroidManifest.xml "$out/android"
    Copy-Item backup-v2.0/Crownvale.html "$out/backup-v2.0"
    Copy-Item verify.ps1 $out
    Push-Location $out
    try {
        . ./tools/node.ps1
        $exe=Find-CrownvaleNode
        & $exe tools/pack.cjs
        if ($LASTEXITCODE) {throw 'Offline build'}
        $html=(Get-FileHash Crownvale.html).Hash
    } finally {Pop-Location}
    if ($html -ne (Get-FileHash Crownvale.html).Hash) {throw 'Standalone differs'}
    "PASS $files APK assets, standalone HTML rebuilt and identical. APK $((Get-FileHash Crownvale.apk).Hash)"
} finally {Pop-Location}
