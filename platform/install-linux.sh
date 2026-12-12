#!/usr/bin/env bash
# ABU AYOUB FX · Trading Platform · Linux Setup · Version: v1.2.5
# Adds "ABU AYOUB FX" to the applications menu (and desktop) — opens the platform as an app window. No root needed.
# Run:  curl -fsSL https://qutada.github.io/platform/install-linux.sh | bash
set -e
URL="https://qutada.github.io/platform/"
ICON_URL="https://qutada.github.io/platform/icons/icon-512.png"
DIR="$HOME/.local/share/abu-ayoub-fx"
APPS="$HOME/.local/share/applications"
echo ""
echo "  ABU AYOUB FX · منصة التداول · Trading Platform  v1.2.5"
echo "  -----------------------------------------------------"
mkdir -p "$DIR" "$APPS"
ICON="$DIR/icon.png"
if command -v curl >/dev/null 2>&1; then curl -fsSL "$ICON_URL" -o "$ICON" 2>/dev/null || true
elif command -v wget >/dev/null 2>&1; then wget -qO "$ICON" "$ICON_URL" || true; fi
BR=""
for b in google-chrome google-chrome-stable chromium chromium-browser microsoft-edge microsoft-edge-stable brave-browser vivaldi; do
  if command -v "$b" >/dev/null 2>&1; then BR="$b"; break; fi
done
if [ -z "$BR" ] && command -v flatpak >/dev/null 2>&1; then
  for f in com.google.Chrome org.chromium.Chromium com.microsoft.Edge com.brave.Browser; do
    if flatpak info "$f" >/dev/null 2>&1; then BR="flatpak run $f"; break; fi
  done
fi
if [ -n "$BR" ]; then EXEC="$BR --app=$URL"; else EXEC="xdg-open $URL"; fi
DESK="$APPS/abu-ayoub-fx.desktop"
cat > "$DESK" <<DESKTOP
[Desktop Entry]
Version=1.0
Type=Application
Name=ABU AYOUB FX
Comment=ABU AYOUB FX Trading Platform · منصة التداول
Exec=$EXEC
Icon=$ICON
Terminal=false
Categories=Finance;Office;
StartupWMClass=qutada.github.io__platform
DESKTOP
chmod +x "$DESK"
DESKDIR="$(command -v xdg-user-dir >/dev/null 2>&1 && xdg-user-dir DESKTOP || echo "$HOME/Desktop")"
if [ -d "$DESKDIR" ]; then cp "$DESK" "$DESKDIR/" && chmod +x "$DESKDIR/abu-ayoub-fx.desktop"; command -v gio >/dev/null 2>&1 && gio set "$DESKDIR/abu-ayoub-fx.desktop" metadata::trusted true 2>/dev/null || true; fi
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APPS" >/dev/null 2>&1 || true
echo "  ✓ $DESK"
[ -n "$BR" ] && echo "  المتصفح · Browser: $BR" || echo "  ℹ️  لم يُعثر على Chrome/Chromium/Edge — سيُفتح بالمتصفح الافتراضي · default browser"
echo ""
echo "  ✅ تم التثبيت · Installed — ابحث عن «ABU AYOUB FX» في قائمة التطبيقات"
echo "  إلغاء التثبيت · Uninstall: rm -rf \"$DIR\" \"$DESK\" \"$DESKDIR/abu-ayoub-fx.desktop\""
