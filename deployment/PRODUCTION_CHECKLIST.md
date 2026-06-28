# EVWheelz Production Checklist

## Before Release

- DNS `A @`, `A www`, and `A staging` point to the VPS IP.
- Supabase migrations `0001` and `0002` are executed.
- `.env.production` exists on the VPS and has production values.
- `npm run check:prod` passes locally or on VPS.
- `pm2 status` shows `evwheelz-web` online.
- `nginx -t` passes.
- SSL is active for `evwheelz.in` and `www.evwheelz.in`.
- `certbot renew --dry-run` passes.

## Smoke Tests

- `https://evwheelz.in` opens.
- `https://evwheelz.in/ev-cars` opens.
- `https://evwheelz.in/ev-scooters` opens.
- `https://evwheelz.in/ev-stations/bangalore` opens.
- `https://evwheelz.in/api/health` returns `status: ok`.
- `https://evwheelz.in/robots.txt` returns crawler rules.
- `https://evwheelz.in/sitemap.xml` returns sitemap URLs.

## Operational Checks

- Keep `SUPABASE_SERVICE_ROLE_KEY` out of frontend and GitHub.
- Keep `.env.production` only on the VPS.
- Enable Supabase backups.
- Set Google Maps and SMS billing alerts before enabling those features.
- Keep PM2 startup enabled after reboot.
