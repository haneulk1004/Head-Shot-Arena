#!/bin/sh
# Rebuild dist/index.html from V8.4.0 by applying C1, C2, C3, C3.1, C4 and C5 in order.
set -e
here=$(cd "$(dirname "$0")/.." && pwd)
cp "$here/../v8.4.0/dist/index.html" "$here/dist/index.html"
for step in patch_c1 patch_c2 patch_c3 patch_c31 patch_c4 patch_c5; do
  python3 "$here/tools/$step.py" "$here/dist/index.html"
done
