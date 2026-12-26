$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path $PSScriptRoot)
$root=(Get-Location).Path
$apk=Get-FileHash -LiteralPath ./Crownvale.apk
if ($apk.Hash -ne (Get-FileHash ./release/android/Crownvale.apk).Hash) {throw 'APK mismatch'}
function New-VerifiedArchive([string]$out, [string[]]$paths){
    $file=Join-Path $root $out
    $stage=Join-Path $root ($out+'.'+[guid]::NewGuid().ToString()+'.stage')
    $zip=[IO.Compression.ZipFile]::Open($stage,'Create')
    $expected=@{}
    try{
        foreach($item in $paths){
            foreach($entry in Get-ChildItem -LiteralPath $item -Recurse -File -Force){
                $name=$entry.FullName.Substring($root.Length+1).Replace('\','/')
                if ($name -match '(^android/\.build/|keystore|^tools/.*\.png$|^qa/(review|device|open-error|v12-before-upgrade|v12-resume)\.png$|^qa/(campaign|rebalance|android-build|stage)\.log$|^backup-v1)'){continue}
                [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip,$entry.FullName,$name)|Out-Null
                $expected.Add($name,(Get-FileHash -LiteralPath $entry.FullName).Hash)
            }
        }
    } finally {$zip.Dispose()}
    $check=[IO.Compression.ZipFile]::OpenRead($stage)
    try{
        if($check.Entries.Count -ne $expected.Count -or !$expected.Count){throw 'Archive count mismatch'}
        foreach($entry in $check.Entries){
            $stream=$entry.Open()
            try{if((Get-FileHash -InputStream $stream).Hash -ne $expected[$entry.FullName]){throw "Archive mismatch $($entry.FullName)"}}finally{$stream.Dispose()}
        }
    }finally{$check.Dispose()}
    [IO.File]::Move($stage,$file,$true)
    Write-Output "PASS $out, $($expected.Count) files verified by SHA-256"
}
New-VerifiedArchive 'Crownvale-Android.zip' @('Crownvale.apk')
New-VerifiedArchive 'Crownvale.zip' @('web','ios','backup-v6.0/web','backup-v5.0/web','backup-v4.3/web','backup-v4.2/web','backup-v2.6/web','backup-v2.7/web','backup-v2.8/web','backup-v2.9/web','backup-v3.0/web','backup-v3.1/web','backup-v3.2/web','backup-v4.0/web','backup-v4.1/web','tools','tests','android','docs','qa','release/android','store','README.md','Crownvale-2.3-Review.html','Crownvale-2.2-Review.html','Crownvale-2.1-Review.html','Crownvale-2.0-Review.html','Crownvale-Review.html','Crownvale-Android.zip','Crownvale.html','Play-on-phone.cmd','verify.ps1','Crownvale-preview.png')

