#!/bin/bash
set -eu
cd "$(dirname "$0")"
root=$(mktemp -d ./package.XXXXXXXX)
install -Dm755 psychic "$root/usr/bin/psychic"
install -Dm644 psychic.desktop "$root/usr/share/applications/psychic.desktop"
install -Dm644 ../game/dist/index.html "$root/usr/share/psychic/index.html"
install -Dm644 ../icon.png "$root/usr/share/icons/hicolor/1024x1024/apps/psychic.png"
mkdir -p "$root/DEBIAN"
cp -r ../game/licenses "$root/usr/share/psychic/"
chmod -R a+rX "$root"
cat > "$root/DEBIAN/control" <<'DEB'
Package: psychic-greyhaven
Version: 1.0.0
Architecture: all
Maintainer: Psychic <support@example.invalid>
Depends: xdg-utils, chromium | firefox | firefox-esr | google-chrome-stable | www-browser
Description: Psychic offline detective game for a modern graphical browser
DEB
dpkg-deb --root-owner-group --build "$root" ../../Psychic-Linux.deb
