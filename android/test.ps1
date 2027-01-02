$ErrorActionPreference = 'Stop'
[xml]$manifest = Get-Content -LiteralPath "$PSScriptRoot/AndroidManifest.xml" -Raw
if (($manifest.manifest.application.activity.configChanges -split '\|') -contains 'density') {
    throw 'Density changes must recreate the WebView to keep the HUD within the display'
}
if ($manifest.manifest.'uses-sdk'.targetSdkVersion -ne '36' -or $manifest.manifest.versionCode -ne '55' -or
    $manifest.manifest.versionName -ne '29.0' -or $manifest.manifest.application.enableOnBackInvokedCallback -ne 'true') {
    throw 'Version 29.0 must target API 36, carry code 55 and support predictive Back'
}
$apk = "$PSScriptRoot\.build\smoke.apk"
$hashes = foreach ($run in 1, 2) {
    & "$PSScriptRoot\build.ps1" -Smoke | Out-Host
    $archive = [IO.Compression.ZipFile]::OpenRead($apk)
    try {
        $dex = $archive.GetEntry('classes.dex')
        if ($dex.LastWriteTime -ne $archive.GetEntry('AndroidManifest.xml').LastWriteTime) {
            throw 'Build time leaked into classes.dex timestamp'
        }
        $reader = [IO.StreamReader]::new($dex.Open(),[Text.Encoding]::ASCII)
        try { $constants = $reader.ReadToEnd() } finally { $reader.Dispose() }
        foreach ($expected in 'https://appassets.androidplatform.net/index.html','window.crownPause()','window.crownResume()',
            'window.gameBack()','registerOnBackInvokedCallback','onRenderProcessGone','setDomStorageEnabled','CrownStorage','kingdom.json',
            'dispatchTouchEvent','getDownTime','postVisualStateCallback','clientWaitSync','registerFrameCommitCallback','Early gesture ignored','Startup frame ready') {
            if (!$constants.Contains($expected)) { throw "DEX missing contract $expected" }
        }
        $assets = @($archive.Entries | Where-Object { $_.FullName.StartsWith('assets/') })
        if ($assets.Count -ne 1 -or $assets[0].FullName -ne 'assets/index.html') {
            throw 'Smoke build must include only the isolated fixture'
        }
    } finally {
        $archive.Dispose()
    }
    (Get-FileHash -LiteralPath $apk).Hash
}
if ($hashes[0] -ne $hashes[1]) { throw 'Two consecutive builds produced different APKs' }
Write-Output "Matching APKs $($hashes[0])"
$bundle = "$PSScriptRoot\.build\smoke.aab"
$hashes = foreach ($run in 1, 2) {
    & "$PSScriptRoot\bundle.ps1" -Smoke -CheckUniversal | Out-Host
    (Get-FileHash -LiteralPath $bundle).Hash
}
if ($hashes[0] -ne $hashes[1]) { throw 'Two consecutive builds produced different bundles' }
Write-Output "Matching bundles $($hashes[0])"
