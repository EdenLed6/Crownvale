param([Parameter(Mandatory)] [string]$Adb,[string]$Serial='emulator-5584')
$ErrorActionPreference='Stop'
if($Serial -notmatch '^emulator-\d+$'){throw 'Emulator only'}
$root=Split-Path -Parent $PSScriptRoot
$work=Join-Path ([IO.Path]::GetTempPath()) ('CrownvaleProbe'+[guid]::NewGuid().ToString('N'))
$package='games.crownvale.travelqa'
if(& $Adb -s $Serial shell pm path $package){throw 'Probe package already present'}
New-Item -ItemType Directory "$work/android" | Out-Null
Copy-Item -Recurse "$root/android/res" "$work/android/res"
foreach($file in 'RealmActivity.java','build.ps1','AndroidManifest.xml'){
 $source=(Get-Content -Raw "$root/android/$file").Replace('games.crownvale.realm',$package).Replace('games\crownvale\realm','games\crownvale\travelqa')
 $source=$source.Replace('new WebChromeClient()', 'new WebChromeClient(){public boolean onConsoleMessage(android.webkit.ConsoleMessage m){Log.i("TravelProbe",m.message());return true;}}')
 Set-Content -Encoding utf8 "$work/android/$file" $source
}
foreach($version in '28','29'){
 $base=if($version -eq '28'){"$root/backup-v2.8/web"}else{"$root/web"}
 Copy-Item -Recurse $base "$work/web$version"
 Copy-Item "$PSScriptRoot/ride-probe29.js" "$work/web$version/probe.js"
 $index="$work/web$version/index.html"
 (Get-Content -Raw $index).Replace('</body>','<script src="probe.js"></script></body>')|Set-Content -Encoding utf8 $index
 (Get-Content -Raw "$work/android/build.ps1").Replace('$root\web"','$root\web'+$version+'"')|Set-Content -Encoding utf8 "$work/android/probe.ps1"
 & "$work/android/probe.ps1"
 Copy-Item "$work/Crownvale.apk" "$work/$version.apk"
}
foreach($version in '28','29','29','28'){
 & $Adb -s $Serial install -r "$work/$version.apk"
 if($LASTEXITCODE){throw 'Install failed'}
 & $Adb -s $Serial shell am start -W -n "$package/.RealmActivity"
 $appPid=(& $Adb -s $Serial shell pidof $package).Trim()
 $stop=[datetime]::UtcNow.AddSeconds(90)
 $records=@()
 do{
  $records=@(& $Adb -s $Serial logcat -d --pid=$appPid -v raw TravelProbe:I '*:S' | Where-Object {$_ -like 'CV_PROBE*'})
  if($records -match 'CV_PROBE FAIL'){throw ($records -join ' ')}
  if([datetime]::UtcNow -gt $stop){throw ('Timed out '+($records -join ' '))}
  if($records -contains 'CV_PROBE DONE'){break}
  Start-Sleep -Milliseconds 1000
 }while($true)
 if($records.Count -ne 5){throw 'Missing measurement'}
 $records|ForEach-Object {"$version $_"}
}
& $Adb -s $Serial uninstall $package
if($LASTEXITCODE){throw 'Probe removal failed'}
'PASS paired travel benchmark'
