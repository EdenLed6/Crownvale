param(
    [Parameter(Mandatory)][string]$Serial,
    [Parameter(Mandatory)][string]$Evidence,
    [ValidateRange(1,100)][int]$Count=12,
    [switch]$Hold,
    [switch]$Background
)
$ErrorActionPreference='Stop'
if($Serial -notmatch '^emulator-[0-9]+$'){throw 'Test emulator required'}
$adb=Join-Path $env:ANDROID_HOME 'platform-tools/adb.exe'
function Invoke-StartupDevice {
    $result=& $adb -s $Serial @args
    if($LASTEXITCODE){throw "adb failed for $($args[0])"}
    return $result
}
function Get-GameFlags {
    $window=Invoke-StartupDevice shell dumpsys window windows |
        Select-String 'Window #[0-9]+ Window\{.* games\.crownvale\.realm/.*RealmActivity\}:' -Context 0,9 |
        Select-Object -First 1
    $flags=@($window.Context.PostContext -match '^\s+fl=')
    if($flags.Count -ne 1){throw 'Cannot determine Android game window flags'}
    return $flags[0].Trim()
}
function Get-GameTimeouts {
    Invoke-StartupDevice logcat -b events -d | Select-String 'am_anr.*games\.crownvale\.realm'
}
$package='games.crownvale.realm'
$device=Invoke-StartupDevice emu avd name
if($device -notcontains 'CV251'){throw 'Use only the disposable CV251 AVD'}
$events=@(Get-GameTimeouts)
Invoke-StartupDevice shell am force-stop $package
$log=@(Invoke-StartupDevice shell am start -W -n "$package/.RealmActivity")
$pidGame=(Invoke-StartupDevice shell pidof $package).Trim()
$log+="Activity PID $pidGame"
$start=Get-GameFlags
$log+="Loading $start"
$log|Set-Content -Encoding utf8NoBOM -LiteralPath $Evidence
if($start -notmatch '\bNOT_TOUCHABLE\b'){throw 'Window accepts input while loading'}
$clock=[Diagnostics.Stopwatch]::StartNew()
if($Hold){
    $log+="Hold start $(Invoke-StartupDevice shell date +%T.%3N)"
    Invoke-StartupDevice shell input swipe 542 2062 543 2063 8900
    $log+="Hold end $(Invoke-StartupDevice shell date +%T.%3N)"
}else{
    for($i=0;$i -lt $Count;$i++){
        $at=$clock.ElapsedMilliseconds
        Invoke-StartupDevice shell input tap 542 2062 |Out-Null
        $log+="Tap $i at $at ms, ADB round trip $($clock.ElapsedMilliseconds-$at) ms"
    }
}
if($Background){
    Invoke-StartupDevice shell input keyevent KEYCODE_HOME
    $log+=Invoke-StartupDevice shell am start -W -n "$package/.RealmActivity"
}
do {
    $native=@(Invoke-StartupDevice logcat --pid=$pidGame -v threadtime -d -s Crownvale:I)
} until (($native -match 'Startup frame ready') -or $clock.Elapsed.TotalSeconds -gt 35)
$log+=$native
$end=Get-GameFlags
$log+="Ready $end"
$after=@(Get-GameTimeouts)
$log+="New ANRs $($after.Count-$events.Count)"
$log|Set-Content -Encoding utf8NoBOM -LiteralPath $Evidence
$log|Select-Object -Last 4
if($after.Count -gt $events.Count){throw 'Android input timeout'}
if(@($native -match 'Startup GPU work complete').Count -ne 1){throw 'Missing GPU signal'}
if(@($native -match 'Startup frame ready').Count -ne 1){throw 'Expected one game frame readiness event'}
if($end -match '\bNOT_TOUCHABLE\b'){throw 'Game window is still blocked'}
if((Invoke-StartupDevice shell pidof $package).Trim() -ne $pidGame){throw 'Process changed during launch'}
if($Hold){'Check city before tapping Work.';return}
Invoke-StartupDevice shell input tap 542 2062 |Out-Null
'Sent one post-ready Work tap. Verify roster on the emulator.'
Add-Type -AssemblyName System.Drawing
function Test-WorkTitle([string]$File) {
    # Compare the Work lettering on the fixed 1080 x 2400 QA device.
    $bitmap=[Drawing.Bitmap]::FromFile($File)
    try {
        if($bitmap.Width -ne 1080 -or $bitmap.Height -ne 2400){throw 'Unexpected test resolution'}
        $matchesCount=0
        $pixels=0
        for($x=191;$x -lt 322;$x+=2){
            for($y=441;$y -lt 499;$y+=2){
                $expected=$reference.GetPixel($x,$y)
                $actual=$bitmap.GetPixel($x,$y)
                if($expected.R -gt 150){
                    $pixels++
                    if([Math]::Abs([int]$expected.R-$actual.R) -lt 18 -and
                       [Math]::Abs([int]$expected.G-$actual.G) -lt 18 -and
                       [Math]::Abs([int]$expected.B-$actual.B) -lt 18){$matchesCount++}
                }
            }
        }
        if($pixels -lt 100){throw 'Invalid reference crop'}
        return ($matchesCount / $pixels) -ge 0.93
    } finally {$bitmap.Dispose()}
}
$reference=[Drawing.Bitmap]::FromFile("$PSScriptRoot/../qa/evidence/25.1/work.png")
$capture=[IO.Path]::ChangeExtension((Resolve-Path -LiteralPath $Evidence).Path,'png')
$watch=[Diagnostics.Stopwatch]::StartNew()
try {
    do {
        Invoke-StartupDevice shell screencap -p /sdcard/roster251.png
        Invoke-StartupDevice pull /sdcard/roster251.png $capture|Out-Null
        $opened=Test-WorkTitle $capture
    } until($opened -or $watch.Elapsed.TotalSeconds -gt 15)
} finally {$reference.Dispose()}
$timeouts=@(Get-GameTimeouts).Count-$events.Count
"Work visible $opened. New ANRs including post-ready tap $timeouts"|Tee-Object -FilePath $Evidence -Append
if($timeouts -ne 0 -or !$opened){throw 'Post-ready tap failed'}
