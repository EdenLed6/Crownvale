# Prefer the official standalone jar. The offline fallback uses only pinned cached dependencies.
if ($Bundletool) {
    $bundleArgs = @('-jar', (Resolve-Path -LiteralPath $Bundletool).Path)
} else {
    $cache = "$env:USERPROFILE\.gradle\caches\modules-2\files-2.1"
    $dependencies = @(
        'com.android.tools.build\bundletool\1.14.0',
        'com.android.tools.build\aapt2-proto\8.1.0-10154469',
        'com.android.tools.build\apksig\8.1.0',
        'com.google.guava\guava\31.1-jre',
        'com.google.guava\failureaccess\1.0.1',
        'com.google.protobuf\protobuf-java\3.19.3',
        'com.google.protobuf\protobuf-java-util\3.19.3',
        'com.google.code.gson\gson\2.8.9',
        'com.google.dagger\dagger\2.28.3',
        'javax.inject\javax.inject\1',
        'org.bitbucket.b_c\jose4j\0.7.0',
        'org.slf4j\slf4j-api\1.7.30'
    )
    $classpath = foreach ($dep in $dependencies) {
        $jar = Get-Item -Path "$cache\$dep\*\*.jar" -ErrorAction SilentlyContinue
        if (!$jar) { throw "Missing $dep. Set BUNDLETOOL_JAR to an official bundletool-all jar." }
        $jar.FullName
    }
    $bundleArgs = @('-cp', ($classpath -join ';'), 'com.android.tools.build.bundletool.BundleToolMain')
}
function Invoke-BundleTool {
    Invoke-AndroidTool $java "-Djava.io.tmpdir=$build" @bundleArgs @args
}
