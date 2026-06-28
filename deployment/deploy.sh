#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/evwheelz"
BRANCH="${1:-main}"

cd "$APP_DIR"

git fetch origin "$BRANCH"
git reset --hard "origin/$BRANCH"

npm ci
npm run check:prod

pm2 reload ecosystem.config.cjs --update-env || pm2 start ecosystem.config.cjs
pm2 save

sudo nginx -t
sudo systemctl reload nginx

curl -fsS http://127.0.0.1:3000/api/health
