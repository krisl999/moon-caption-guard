#!/usr/bin/env bash
# Rebuild the web demo's engine from the MoonBit sources.
#
# Compiles web/bridge (which wraps the library in the repo root) to JS
# and copies the bundle next to index.html as moon-caption-guard.js.
# The committed copy means the demo also works without building at all;
# run this after changing the library or the bridge.
set -euo pipefail

cd "$(dirname "$0")/.."
export PATH="$HOME/.moon/bin:$PATH"

moon build web/bridge --target js --release --deny-warn
cp _build/js/release/build/web/bridge/bridge.js web/moon-caption-guard.js
echo "web/moon-caption-guard.js updated ($(wc -c < web/moon-caption-guard.js) bytes)"
echo "Open web/index.html in a browser (file:// works), or serve the folder:"
echo "  python3 -m http.server -d web 8000   # then http://localhost:8000"
