#!/usr/bin/env bash
# Kopioi sovelluksen lähdekoodin (ilman Androidia, APK:ita ja node_modulesia) kansioon app/,
# jotta GitHub-repo on omavarainen ja Actions voi rakentaa selainversion.
set -euo pipefail
SRC="${1:-/workspace/seitseman-voimaa}"
DEST="$(cd "$(dirname "$0")/.." && pwd)/app"
rm -rf "$DEST"
mkdir -p "$DEST"
tar -C "$SRC" \
  --exclude=./node_modules --exclude=./dist --exclude=./android --exclude='*.apk' \
  --exclude=./play-release --exclude=./screenshots --exclude=./tarot-samples --exclude=./.git \
  --exclude='./scripts/audit-*' --exclude='./scripts/shots*' --exclude=./scripts/test-and-shots.mjs \
  -cf - . | tar -C "$DEST" -xf -
echo "Sovellus kopioitu: $DEST (versio $(node -p "require('$DEST/package.json').version"))"
