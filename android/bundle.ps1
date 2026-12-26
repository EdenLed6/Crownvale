param(
    [string]$Sdk = $env:ANDROID_HOME,
    [string]$Jdk = $env:JAVA_HOME,
    [string]$Bundletool = $env:BUNDLETOOL_JAR,
    [switch]$CheckUniversal,
    [switch]$Smoke
)
& "$PSScriptRoot\build.ps1" -Bundle @PSBoundParameters
