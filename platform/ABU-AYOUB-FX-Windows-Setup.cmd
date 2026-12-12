<# :
@echo off
rem ABU AYOUB FX · Trading Platform · Windows Setup · Version: v1.1.5
rem Creates Desktop + Start Menu shortcuts that open the platform as an app window (Edge or Chrome). No admin rights needed.
chcp 65001 >nul
title ABU AYOUB FX - Setup v1.1.5
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ((Get-Content -LiteralPath '%~f0' -Raw -Encoding UTF8))"
echo.
pause
exit /b
#>
# ===== PowerShell part · v1.1.5 =====
$ErrorActionPreference = 'Stop'
$Url     = 'https://qutada.github.io/platform/'
$IconUrl = 'https://qutada.github.io/platform/icons/app.ico'
$Name    = 'ABU AYOUB FX'
$AppDir  = Join-Path $env:LOCALAPPDATA 'ABU AYOUB FX'
Write-Host ''
Write-Host '  ABU AYOUB FX · منصة التداول · Trading Platform  v1.1.5' -ForegroundColor Yellow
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

  # uninstaller
  $un = Join-Path $AppDir 'Uninstall.cmd'
  $unText = "@echo off`r`ndel `"$($targets[0])`" 2>nul`r`ndel `"$($targets[1])`" 2>nul`r`nrmdir /s /q `"$AppDir`"`r`necho ABU AYOUB FX removed.`r`npause`r`n"
  [IO.File]::WriteAllText($un, $unText)
  Write-Host ''
  Write-Host '  ✅ تم التثبيت · Installed. افتح «ABU AYOUB FX» من سطح المكتب أو قائمة ابدأ.' -ForegroundColor Green
  Write-Host "  إلغاء التثبيت · Uninstall: $un"
  Start-Process -FilePath $Browser -ArgumentList $LaunchArgs
} catch {
  Write-Host "  ✗ $($_.Exception.Message)" -ForegroundColor Red
}
