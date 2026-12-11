# SkyBookFare takedown

Date: 2026-12-11

## Done in repo (pushed to `main`)

- Homepage replaced with an offline notice
- Layout stripped (no nav, footer, ads, analytics, or schema)
- `robots.txt` disallows all crawlers
- Sitemap emptied
- Public app routes redirect to `/`
- Flight API returns HTTP 410 Gone
- `X-Robots-Tag: noindex, nofollow` on responses

## Pending (dashboard)

Vercel project pause from this agent returned **403 Forbidden**.

To fully stop serving on `skybookfare.com`:

1. Open the Vercel project for SkyBookFare (team **ajed**, project **skybook**)
2. Settings → General → **Pause Project** (or Deployment Protection / pause production)
3. Confirm `https://www.skybookfare.com` returns **503** / `DEPLOYMENT_PAUSED`

Git history is preserved; source files under `app/` remain in the repo for restore.
