<# :
@echo off
rem ABU AYOUB FX · Trading Platform · Windows Setup · Version: v1.3.0
rem Creates Desktop + Start Menu shortcuts that open the platform as an app window (Edge or Chrome). No admin rights needed.
rem v1.3.0: + ABS-FX-MCP (direct MT5 link, no EA) installed/updated in place and started with Windows. Your templates, charts and settings are kept.
chcp 65001 >nul
title ABU AYOUB FX - Setup v1.3.0
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ((Get-Content -LiteralPath '%~f0' -Raw -Encoding UTF8))"
echo.
pause
exit /b
#>
# ===== PowerShell part · v1.3.0 =====
$ErrorActionPreference = 'Stop'
$Url     = 'https://qutada.github.io/platform/'
$IconUrl = 'https://qutada.github.io/platform/icons/app.ico'
$Name    = 'ABU AYOUB FX'
$AppDir  = Join-Path $env:LOCALAPPDATA 'ABU AYOUB FX'
Write-Host ''
Write-Host '  ABU AYOUB FX · منصة التداول · Trading Platform  v1.3.0' -ForegroundColor Yellow
Write-Host '  -----------------------------------------------------'
try {
  New-Item -ItemType Directory -Force -Path $AppDir | Out-Null
  $Icon = Join-Path $AppDir 'app.ico'
  try { Invoke-WebRequest -Uri $IconUrl -OutFile $Icon -UseBasicParsing } catch { Write-Host '  ! تعذّر تنزيل الأيقونة · icon download failed (continuing)' -ForegroundColor DarkYellow }

  $cands = @(
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
    "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
    "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe")
  $Browser = $cands | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
  if (-not $Browser) { throw 'لم يُعثر على Edge أو Chrome · Microsoft Edge or Google Chrome is required' }
  Write-Host "  المتصفح · Browser: $Browser"


  $LaunchArgs = "--app=$Url --window-size=1400,900"
  $sh = New-Object -ComObject WScript.Shell
  # 🔁 تحديث: الإبقاء على ملف تعريف المتصفح المستخدم سابقاً (بيانات المنصة: النماذج والشارتات والإعدادات) · keep the previous browser profile
  $old = Join-Path ([Environment]::GetFolderPath('Desktop')) "$Name.lnk"
  if (Test-Path $old) { try { $oa = $sh.CreateShortcut($old).Arguments; if ($oa -match '(--profile-directory=("[^"]+"|\S+))') { $LaunchArgs = $Matches[1] + ' ' + $LaunchArgs } } catch {} }
  $targets = @(
    (Join-Path ([Environment]::GetFolderPath('Desktop')) "$Name.lnk"),
    (Join-Path ([Environment]::GetFolderPath('Programs')) "$Name.lnk"))
  foreach ($t in $targets) {
    $l = $sh.CreateShortcut($t)
    $l.TargetPath = $Browser; $l.Arguments = $LaunchArgs; $l.WorkingDirectory = $AppDir
    $l.Description = 'ABU AYOUB FX Trading Platform'
    if (Test-Path $Icon) { $l.IconLocation = "$Icon,0" }
    $l.Save()
    Write-Host "  ✓ $t" -ForegroundColor Green
  }

  # ===== 🔌 ABS-FX-MCP: ربط المنصة بحساب MT5 على هذا الجهاز بدون بوت · direct MT5 link =====
  $McpDir = Join-Path $AppDir 'ABS-FX-MCP'; $McpExe = Join-Path $McpDir 'ABS-FX-MCP.exe'
  New-Item -ItemType Directory -Force -Path $McpDir | Out-Null
  Write-Host '  ⬇ ABS-FX-MCP …'
  try {
    $tmp = "$McpExe.new"
    Invoke-WebRequest -Uri 'https://qutada.github.io/platform/ABS-FX-MCP.exe' -OutFile $tmp -UseBasicParsing
    Get-Process 'ABS-FX-MCP' -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep -Milliseconds 800
    Move-Item -Force $tmp $McpExe
    $st = Join-Path ([Environment]::GetFolderPath('Startup')) 'ABS-FX-MCP.lnk'
    $l = $sh.CreateShortcut($st); $l.TargetPath = $McpExe; $l.WorkingDirectory = $McpDir; $l.Description = 'ABS-FX-MCP · ABU AYOUB FX MT5 link'; $l.Save()
    Start-Process -FilePath $McpExe -WorkingDirectory $McpDir
    Write-Host '  ✓ ABS-FX-MCP (يعمل مع بدء ويندوز · starts with Windows) — إعداداتك في %APPDATA%\ABS-FX-MCP لم تتغير' -ForegroundColor Green
  } catch { Write-Host "  ! ABS-FX-MCP: $($_.Exception.Message)" -ForegroundColor DarkYellow }

  # uninstaller
  $un = Join-Path $AppDir 'Uninstall.cmd'
  $unText = "@echo off`r`ntaskkill /f /im ABS-FX-MCP.exe 2>nul`r`ndel `"$($targets[0])`" 2>nul`r`ndel `"$($targets[1])`" 2>nul`r`ndel `"$st`" 2>nul`r`nrmdir /s /q `"$AppDir`"`r`necho ABU AYOUB FX removed.`r`npause`r`n"
  [IO.File]::WriteAllText($un, $unText)
  Write-Host ''
  Write-Host '  ✅ تم التثبيت · Installed. افتح «ABU AYOUB FX» من سطح المكتب أو قائمة ابدأ.' -ForegroundColor Green
  Write-Host "  إلغاء التثبيت · Uninstall: $un"
  Start-Process -FilePath $Browser -ArgumentList $LaunchArgs
} catch {
  Write-Host "  ✗ $($_.Exception.Message)" -ForegroundColor Red
}
