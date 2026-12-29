# zest

Source for https://zestworks.ai.

| Path | What it is |
| --- | --- |
| `site/` | The page, favicon and fonts |
| `worker/handler.js` | Serves them |
| `scripts/build.mjs` | Builds everything into `dist/worker.js` |
| `scripts/deploy.sh` | Builds and publishes to the `zestworks-site` Worker |

Edit `site/index.html`, then run:

    CLOUDFLARE_ACCOUNT_ID=... CLOUDFLARE_API_TOKEN=... zest/scripts/deploy.sh

Nothing deploys automatically on push.

## Cloudflare settings (not managed by these scripts)

- `zestworks.ai` is a custom domain on `zestworks-site`.
- `www.zestworks.ai` returns a 302 to the root (a redirect rule and a proxied `AAAA 100::` record).
- "Always Use HTTPS" is on for the zone.
- `gtm.zestworks.ai` is a separate Worker, `zestworks-gtm`.
