#!/usr/bin/env bash
# Builds and publishes https://zestworks.ai (Worker "zestworks-site").
# Needs CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (Workers Scripts: Edit).
# In the GTM cloud environment, set the token to any placeholder; the proxy supplies the real one.
set -euo pipefail
: "${CLOUDFLARE_ACCOUNT_ID:?}" "${CLOUDFLARE_API_TOKEN:?}"
cd "$(dirname "$0")/.."
node scripts/build.mjs
curl -sS --fail-with-body -X PUT \
  "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/workers/scripts/zestworks-site" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  -F 'metadata={"main_module":"worker.js","compatibility_date":"2026-12-01"};type=application/json' \
  -F 'worker.js=@dist/worker.js;type=application/javascript+module' >/dev/null
echo "deployed to https://zestworks.ai"
