#!/usr/bin/env bash
# نشر لينا على Netlify عبر الـ API (مش محتاج سحب ورمي يدوي)
# الاستخدام: NETLIFY_TOKEN=... ./scripts/netlify-deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SITE_ID="d7a18838-658f-4fbb-a1c5-fdd575baaa45"
TOKEN="${NETLIFY_TOKEN:?set NETLIFY_TOKEN}"
ZIP="$(mktemp -t lina-site-XXXX).zip"
zip -qr "$ZIP" index.html lina.js lina.css journey-data.js deed-data.js vendors-data.js vendor icons manifest.webmanifest sw.js
curl -sS -X POST "https://api.netlify.com/api/v1/sites/$SITE_ID/deploys" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/zip" \
  --data-binary @"$ZIP" | python3 -c 'import json,sys; d=json.load(sys.stdin); print("deploy", d.get("id"), d.get("state"))'
rm -f "$ZIP"
