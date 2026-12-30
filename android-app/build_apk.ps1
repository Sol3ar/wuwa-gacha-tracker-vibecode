$ErrorActionPreference = "Stop"

$appDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootDir = Split-Path -Parent $appDir

$sdk = "$env:LOCALAPPDATA\Android\Sdk"
$androidJar = "$sdk\platforms\android-37.0\android.jar"
$buildTools = "$sdk\build-tools\36.0.0"

$aapt2 = "$buildTools\aapt2.exe"
$d8 = "$buildTools\d8.bat"
$zipalign = "$buildTools\zipalign.exe"
$apksigner = "$buildTools\apksigner.bat"

$javaBin = "$env:JAVA_HOME\bin"
$javac = "$javaBin\javac.exe"
$jar = "$javaBin\jar.exe"
$keytool = "$javaBin\keytool.exe"

foreach ($tool in @($androidJar, $aapt2, $d8, $zipalign, $apksigner, $javac, $jar, $keytool)) {
    if (-not (Test-Path $tool)) {
        throw "Missing required tool/file: $tool"
    }
}

$buildDir = Join-Path $appDir "build"
$assetsDir = Join-Path $buildDir "assets"
$genDir = Join-Path $buildDir "gen"
$classesDir = Join-Path $buildDir "classes"
$dexDir = Join-Path $buildDir "dex"
$distDir = Join-Path $appDir "dist"

# Clean previous build outputs
if (Test-Path $buildDir) {
    Remove-Item $buildDir -Recurse -Force
}
New-Item -ItemType Directory -Force -Path `
    $assetsDir, `
    (Join-Path $assetsDir "data"), `
    (Join-Path $assetsDir "assets"), `
    (Join-Path $assetsDir "assets\chars"), `
    $genDir, `
    $classesDir, `
    $dexDir, `
    $distDir, `
    (Join-Path $appDir "res\drawable-nodpi"), `
    (Join-Path $appDir "res\mipmap-xxhdpi") | Out-Null

# 1. Sync web assets & launcher icons from workspace root
Copy-Item (Join-Path $rootDir "index.html") (Join-Path $assetsDir "index.html") -Force
Copy-Item (Join-Path $rootDir "data\character-benchmarks.js") (Join-Path $assetsDir "data\character-benchmarks.js") -Force
Copy-Item (Join-Path $rootDir "assets\*.webp") (Join-Path $assetsDir "assets\") -Force
Copy-Item (Join-Path $rootDir "assets\chars\*.webp") (Join-Path $assetsDir "assets\chars\") -Force

Copy-Item (Join-Path $rootDir "assets\brand-logo.webp") (Join-Path $appDir "res\drawable-nodpi\brand_logo.webp") -Force
Copy-Item (Join-Path $rootDir "assets\brand-logo.webp") (Join-Path $appDir "res\mipmap-xxhdpi\ic_launcher.webp") -Force

# 2. Compile resources
Write-Host "[1/6] Compiling resources with aapt2..."
$resZip = Join-Path $buildDir "res.zip"
& $aapt2 compile --dir (Join-Path $appDir "res") -o $resZip
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

# 3. Link resources (assets are packaged via jar below so zip entries always use forward slashes '/')
Write-Host "[2/6] Linking APK with aapt2..."
$unalignedApk = Join-Path $buildDir "unaligned.apk"
& $aapt2 link `
    -o $unalignedApk `
    -I $androidJar `
    --manifest (Join-Path $appDir "AndroidManifest.xml") `
    --java $genDir `
    --min-sdk-version 24 `
    --target-sdk-version 35 `
    --version-code 6 `
    --version-name "1.4.0" `
    $resZip
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# 4. Compile Java sources
Write-Host "[3/6] Compiling Java sources with javac..."
$javaFiles = @(
    Get-ChildItem -Path $genDir -Filter "*.java" -Recurse | ForEach-Object { $_.FullName }
    Get-ChildItem -Path (Join-Path $appDir "src") -Filter "*.java" -Recurse | ForEach-Object { $_.FullName }
)
& $javac -source 11 -target 11 -encoding UTF-8 -classpath $androidJar -d $classesDir $javaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

# 5. Convert bytecode to DEX
Write-Host "[4/6] Running d8 dexer..."
$classFiles = Get-ChildItem -Path $classesDir -Filter "*.class" -Recurse | ForEach-Object { $_.FullName }
& $d8 --min-api 24 --lib $androidJar --output $dexDir $classFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

# 6. Add classes.dex and web assets to APK (jar enforces '/' paths), then zipalign
Write-Host "[5/6] Packaging & zipaligning APK..."
& $jar uf $unalignedApk -C $dexDir classes.dex -C $buildDir assets
if ($LASTEXITCODE -ne 0) { throw "jar uf failed" }

$alignedApk = Join-Path $buildDir "aligned.apk"
& $zipalign -f -p 4 $unalignedApk $alignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

# 7. Ensure persistent local signing key exists and sign APK
Write-Host "[6/6] Signing & verifying APK..."
$keystore = Join-Path $appDir "wuwa-local.jks"
$storePass = "wuwa-local-calc"
$keyAlias = "wuwacalc"

if (-not (Test-Path $keystore)) {
    & $keytool -genkeypair `
        -v `
        -keystore $keystore `
        -alias $keyAlias `
        -keyalg RSA `
        -keysize 2048 `
        -validity 10000 `
        -storepass $storePass `
        -keypass $storePass `
        -dname "CN=WuWa Convene Calc, O=Sol3ar, C=KR"
    if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
}

$outApk = Join-Path $distDir "astro-waves.apk"
& $apksigner sign `
    --ks $keystore `
    --ks-key-alias $keyAlias `
    --ks-pass "pass:$storePass" `
    --key-pass "pass:$storePass" `
    --out $outApk `
    $alignedApk
if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed" }

& $apksigner verify --verbose $outApk
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

$info = Get-Item $outApk
Write-Host ""
Write-Host "BUILD SUCCESS: $($info.FullName) ($([Math]::Round($info.Length / 1KB, 1)) KB)"
