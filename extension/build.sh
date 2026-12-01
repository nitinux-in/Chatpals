#!/bin/sh
# Copies the shared sidekick library (engine, task flows, characters) from the Studio prototype into the extension.
# poc/sidekicks is the source of truth; run this after changing anything there.
set -e
cd "$(dirname "$0")"
SRC="../poc/sidekicks"
mkdir -p lib
for f in engine.js tasks.js bear.js dino.js cat.js dog.js; do
  cp "$SRC/$f" "lib/$f"
done
echo "Synced $(ls lib | wc -l | tr -d ' ') files into extension/lib"
