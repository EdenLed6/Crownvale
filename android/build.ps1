param(
    [string]$Sdk = $env:ANDROID_HOME,
    [string]$Jdk = $env:JAVA_HOME,
    [switch]$Smoke,
    [switch]$Staging,
    [switch]$Bundle,
    [switch]$CheckUniversal,
    [string]$Bundletool = $env:BUNDLETOOL_JAR
)
$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest
if (!$Sdk) { $Sdk = $env:ANDROID_SDK_ROOT }
if (!$Sdk) {
    $Sdk = Get-Item -Path "$env:LOCALAPPDATA\Android\Sdk","D:\CrownvaleQA-Android\sdk" -ErrorAction SilentlyContinue |
        Where-Object { Test-Path "$_\platforms\android-36\android.jar" } |
        Select-Object -First 1 -ExpandProperty FullName
}
if (!$Jdk) {
    $Jdk = Get-Item -Path "$env:ProgramFiles\JetBrains\*\jbr" -ErrorAction SilentlyContinue |
        Where-Object { Test-Path "$_\bin\javac.exe" } |
        Select-Object -First 1 -ExpandProperty FullName
}
$tools = "$Sdk\build-tools\36.0.0"
$platform = "$Sdk\platforms\android-36\android.jar"
if (!(Test-Path "$tools\aapt2.exe") -or !(Test-Path $platform)) {
    throw "Point -Sdk at an Android SDK with platform 36 and build-tools 36.0.0."
}
if (!(Test-Path "$Jdk\bin\javac.exe")) { throw "Point -Jdk at a Java 17 JDK." }
if ($CheckUniversal -and !$Bundle) { throw 'Use bundle.ps1 for the universal APK check.' }

function Invoke-AndroidTool([string]$exe) {
    & $exe @args
    if ($LASTEXITCODE -ne 0) { throw "$exe exited with code $LASTEXITCODE" }
}

function Test-CrownvaleApk([string]$path) {
    Invoke-AndroidTool $java -jar $signer verify --verbose $path
    Invoke-AndroidTool "$tools\zipalign.exe" -c 4 $path
    $info = Invoke-AndroidTool "$tools\aapt.exe" dump badging $path
    if (!($info -match "^package: name='games.crownvale.realm'") -or !($info -match "^launchable-activity: name='games.crownvale.realm.RealmActivity'")) {
        throw 'Unexpected package or launcher activity'
    }
    if ($info -match '^uses-permission') { throw 'Unexpected permissions' }
    if (!($info -match "versionCode='42' versionName='18\.10'") -or !($info -match "^targetSdkVersion:'36'") -or !($info -match "^sdkVersion:'26'")) {
        throw 'Unexpected APK version or SDK range'
    }
    if (!$Smoke -and (Test-Path "$root\Crownvale.apk")) {
        $old = (Invoke-AndroidTool $java -jar $signer verify --print-certs "$root\Crownvale.apk") -match 'certificate SHA-256 digest:'
        $new = (Invoke-AndroidTool $java -jar $signer verify --print-certs $path) -match 'certificate SHA-256 digest:'
        if (!$old -or ($old -join '') -ne ($new -join '')) { throw 'APK update would change signer. Previous artifact preserved.' }
    }
    Write-Output 'Verified signature, launcher and zip alignment.'
}

$root = Split-Path -Parent $PSScriptRoot
$assets = "$root\web"
$out = "$root\Crownvale.apk"
$build = "$PSScriptRoot\.build\apk"
if ($Staging -or $Bundle) {
    New-Item -ItemType Directory -Force -Path "$root\release\android" | Out-Null
    $out = "$root\release\android\Crownvale.apk"
}
if ($Bundle) {
    $out = "$root\release\android\Crownvale-unsigned.aab"
    $build = "$PSScriptRoot\.build\bundle"
}
$keystore = "$PSScriptRoot\debug.keystore"
if ($env:CROWNVALE_DEBUG_KEYSTORE) {
    $keystore = (Get-Item -LiteralPath $env:CROWNVALE_DEBUG_KEYSTORE -ErrorAction Stop).FullName
}
$java = "$Jdk\bin\java.exe"
$signer = "$tools\lib\apksigner.jar"
New-Item -ItemType Directory -Force -Path "$build\bin" | Out-Null
if ($Smoke) {
    $assets = "$build\fixture"
    $out = "$PSScriptRoot\.build\smoke.apk"
    if ($Bundle) { $out = "$PSScriptRoot\.build\smoke.aab" }
    New-Item -ItemType Directory -Force -Path $assets | Out-Null
    Set-Content -LiteralPath "$assets\index.html" -Encoding Ascii -Value '<!doctype html><title>Packaging test</title><script>window.gameBack=()=>false</script>'
}
if (!(Test-Path "$assets\index.html" -PathType Leaf)) { throw "Missing web/index.html" }

Invoke-AndroidTool "$tools\aapt2.exe" compile --dir "$PSScriptRoot\res" -o "$build\res.zip"
$flags = @()
if ($Bundle) { $flags = @('--proto-format') }
Invoke-AndroidTool "$tools\aapt2.exe" link @flags -I $platform --manifest "$PSScriptRoot\AndroidManifest.xml" -A $assets -o "$build\base.zip" "$build\res.zip"
Invoke-AndroidTool "$Jdk\bin\javac.exe" --release 8 -encoding UTF-8 -cp $platform -d "$build\bin" "$PSScriptRoot\RealmActivity.java"
$classes = Get-ChildItem "$build\bin\games\crownvale\realm" -Filter 'RealmActivity*.class' | ForEach-Object FullName
Invoke-AndroidTool $java -cp "$tools\lib\d8.jar" com.android.tools.r8.D8 --min-api 26 --lib $platform --output $build @classes

Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::Open("$build\base.zip", 'Update')
try {
    $manifest = $archive.GetEntry("AndroidManifest.xml")
    $dexPath = 'classes.dex'
    if ($Bundle) {
        $dexPath = 'dex/classes.dex'
        $moduleManifest = $archive.CreateEntry('manifest/AndroidManifest.xml')
        $moduleManifest.LastWriteTime = $manifest.LastWriteTime
        $inputStream = $manifest.Open()
        $outputStream = $moduleManifest.Open()
        try { $inputStream.CopyTo($outputStream) } finally { $inputStream.Dispose(); $outputStream.Dispose() }
    }
    $dex = [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, "$build\classes.dex", $dexPath)
    $dex.LastWriteTime = $manifest.LastWriteTime
    if ($Bundle) { $manifest.Delete() }
} finally {
    $archive.Dispose()
}
if ($Bundle) {
    . "$PSScriptRoot\bundle-tools.ps1"
    $artifact = "$build\unsigned.aab"
    Invoke-BundleTool build-bundle "--modules=$build\base.zip" "--output=$artifact" --overwrite
    Invoke-BundleTool validate "--bundle=$artifact"
    [xml]$manifestXml = (Invoke-BundleTool dump manifest "--bundle=$artifact" --module=base) -join [Environment]::NewLine
    $app = $manifestXml.manifest
    if ($app.package -ne 'games.crownvale.realm' -or $app.versionCode -ne '42' -or $app.versionName -ne '18.10' -or
        $app.'uses-sdk'.targetSdkVersion -ne '36' -or $app.'uses-sdk'.minSdkVersion -ne '26' -or
        $app.application.activity.name -ne 'games.crownvale.realm.RealmActivity' -or
        $app.SelectNodes('uses-permission').Count -gt 0) { throw "Unexpected bundle manifest $($app.OuterXml)" }
    if ($CheckUniversal) {
        if (!(Test-Path $keystore)) { throw 'Build the local APK before requesting a universal APK check.' }
        Invoke-BundleTool build-apks "--bundle=$artifact" "--output=$build\check.apks" --overwrite --mode=universal "--aapt2=$tools\aapt2.exe" "--ks=$keystore" --ks-key-alias=androiddebugkey --ks-pass=pass:android --key-pass=pass:android
        $set = [IO.Compression.ZipFile]::OpenRead("$build\check.apks")
        try {
            [IO.Compression.ZipFileExtensions]::ExtractToFile($set.GetEntry('universal.apk'), "$build\check.apk", $true)
        } finally { $set.Dispose() }
        Test-CrownvaleApk "$build\check.apk"
    }
    $prefix = 'base/'
} else {
    Invoke-AndroidTool "$tools\zipalign.exe" -f 4 "$build\base.zip" "$build\aligned.apk"
    if (!(Test-Path $keystore)) {
        if (Test-Path "$root\Crownvale.apk") { throw 'Existing APK detected without its local signing key. Refusing to replace signer.' }
        Invoke-AndroidTool "$Jdk\bin\keytool.exe" -genkeypair -alias androiddebugkey -keystore $keystore -storepass android -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname 'CN=Crownvale Debug,O=Local,C=IL'
    }
    $artifact = "$build\signed.apk"
    Invoke-AndroidTool $java -jar $signer sign --ks $keystore --ks-pass pass:android --ks-key-alias androiddebugkey --v4-signing-enabled false --out $artifact "$build\aligned.apk"
    Test-CrownvaleApk $artifact
    $prefix = ''
}
$archive = [IO.Compression.ZipFile]::OpenRead($artifact)
try {
    if (!$archive.GetEntry($prefix + $dexPath)) { throw 'Missing DEX' }
    if ($archive.Entries.FullName -match '\.(keystore|p12|pem|jks|key)$') { throw 'Unexpected private files' }
    if ($Bundle -and ($archive.Entries.FullName -match '^META-INF/')) { throw 'Staging bundle must be unsigned' }
    $files = @(Get-ChildItem -LiteralPath $assets -File -Recurse)
    $packaged = @($archive.Entries | Where-Object { $_.FullName.StartsWith($prefix + 'assets/') })
    if ($packaged.Count -ne $files.Count) { throw 'Unexpected packaged asset count' }
    foreach ($file in $files) {
        $path = $prefix + 'assets/' + $file.FullName.Substring($assets.Length + 1).Replace('\','/')
        $entry = $archive.GetEntry($path)
        if (!$entry) { throw "Missing APK asset $path" }
        $stream = $entry.Open()
        try {
            if ((Get-FileHash -InputStream $stream).Hash -ne (Get-FileHash -LiteralPath $file.FullName).Hash) {
                throw "Asset mismatch $path"
            }
        } finally {
            $stream.Dispose()
        }
    }
} finally {
    $archive.Dispose()
}
Copy-Item -LiteralPath $artifact -Destination $out -Force
Write-Output "Verified version 18.10 (42), target 36, no permissions, DEX, $($files.Count) matching assets."
Write-Output "$out ($((Get-Item $out).Length) bytes)"
