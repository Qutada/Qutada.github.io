#!/bin/bash
# ABU AYOUB FX · Trading Platform · macOS Setup · Version: v1.2.1
# Creates "ABU AYOUB FX.app" in ~/Applications that opens the platform as an app window. No admin rights needed.
# Run:  curl -fsSL https://qutada.github.io/platform/install-mac.sh | bash
set -e
URL="https://qutada.github.io/platform/"
ICON_URL="https://qutada.github.io/platform/icons/icon-512.png"
APP="$HOME/Applications/ABU AYOUB FX.app"
echo ""
echo "  ABU AYOUB FX · منصة التداول · Trading Platform  v1.2.1"
echo "  -----------------------------------------------------"
BROWSER=""
for b in "/Applications/Google Chrome.app" "/Applications/Microsoft Edge.app" "/Applications/Brave Browser.app" "/Applications/Chromium.app" "$HOME/Applications/Google Chrome.app"; do
  if [ -d "$b" ]; then BROWSER="$b"; break; fi
done
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
cat > "$APP/Contents/MacOS/launch" <<LAUNCH
#!/bin/bash
if [ -n "$BROWSER" ] && [ -d "$BROWSER" ]; then
  open -na "$BROWSER" --args --app="$URL"
else
  open "$URL"
fi
LAUNCH
chmod +x "$APP/Contents/MacOS/launch"
cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleName</key><string>ABU AYOUB FX</string>
<key>CFBundleDisplayName</key><string>ABU AYOUB FX</string>
<key>CFBundleIdentifier</key><string>io.github.qutada.abuayoubfx</string>
<key>CFBundleVersion</key><string>1.1.2</string>
<key>CFBundleShortVersionString</key><string>1.1.2</string>
<key>CFBundleExecutable</key><string>launch</string>
<key>CFBundleIconFile</key><string>AppIcon</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>LSUIElement</key><true/>
</dict></plist>
PLIST
TMP="$(mktemp -d)"
if curl -fsSL "$ICON_URL" -o "$TMP/icon.png" 2>/dev/null; then
  mkdir -p "$TMP/AppIcon.iconset"
  for s in 16 32 64 128 256 512; do
    sips -z $s $s "$TMP/icon.png" --out "$TMP/AppIcon.iconset/icon_${s}x${s}.png" >/dev/null 2>&1 || true
    d=$((s*2)); [ $d -le 512 ] && sips -z $d $d "$TMP/icon.png" --out "$TMP/AppIcon.iconset/icon_${s}x${s}@2x.png" >/dev/null 2>&1 || true
  done
  iconutil -c icns "$TMP/AppIcon.iconset" -o "$APP/Contents/Resources/AppIcon.icns" 2>/dev/null || echo "  ! icon skipped"
fi
rm -rf "$TMP"
touch "$APP"
echo "  ✓ $APP"
if [ -n "$BROWSER" ]; then echo "  المتصفح · Browser: $BROWSER"; else echo "  ℹ️  Chrome/Edge غير موجود — سيُفتح في Safari · will open in Safari"; fi
echo ""
echo "  ✅ تم التثبيت · Installed — افتح «ABU AYOUB FX» من Launchpad أو مجلد Applications"
echo "  إلغاء التثبيت · Uninstall: احذف \"$APP\""
open "$APP" || true
