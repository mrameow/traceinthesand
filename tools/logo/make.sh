#!/bin/bash
# Redraws logo.png and the app icons. Needs Chrome. Run from Git Bash: bash tools/logo/make.sh
cd "$(dirname "$0")/../.." && T="$(mktemp -d)" && CH="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
for n in logo name; do npx esbuild tools/logo/$n.src.js --bundle --outfile="$T/$n.js" --log-level=error; echo "<!DOCTYPE html><meta charset=utf-8><body><script src=$n.js></script>" > "$T/$n.html"; done  # name = the game name (logo.png), logo = the picture with no letters (the icons)
U="file:///$(cygpath -m "$T")"
shot() { "$CH" --headless=new --user-data-dir="$(cygpath -w "$T/$1")" --enable-unsafe-swiftshader --hide-scrollbars --default-background-color=00000000 --window-size=$2 --virtual-time-budget=6000 --screenshot="$(cygpath -w "$T/$1.png")" "$U/$3.html#$1" >/dev/null 2>&1; }
shot wide 1600,900 name & shot icon 1024,1024 logo & wait
cp "$T/wide.png" "${1:-.}/logo-full.png"; cp "$T/icon.png" "${1:-.}/icon-full.png"; rm -rf "$T"
