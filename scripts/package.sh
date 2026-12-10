#!/usr/bin/env bash
# Build the static site and zip out/ for Hostinger: files at the top level, no root folder inside.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf .next out
NEXT_PUBLIC_LEADS_ENABLED="${NEXT_PUBLIC_LEADS_ENABLED:-false}" npm run build
mkdir -p ../release
ZIP="../release/expert-medico-static-$(date +%Y-%m-%d).zip"
rm -f "$ZIP"
python3 - "$ZIP" <<'PY'
import os, sys, zipfile
zp = sys.argv[1]
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk("out"):
        for f in files:
            p = os.path.join(root, f)
            z.write(p, os.path.relpath(p, "out"))
PY
echo "$ZIP"
