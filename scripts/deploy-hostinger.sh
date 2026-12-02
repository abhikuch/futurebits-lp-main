#!/usr/bin/env bash
# Remote install/build/restart for Futurebits LP on Hostinger.
# Called after source is synced to APP_DIR (rsync from CI or manual).
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/futurebits-lp}"
PM2_NAME="${PM2_NAME:-futurebits-lp}"

cd "$APP_DIR"

echo "==> Deploying Futurebits LP in $APP_DIR"
echo "==> Node $(node -v) / npm $(npm -v)"

# postcss + tailwindcss live in devDependencies and are required for next build
echo "==> npm ci"
npm ci

echo "==> production build"
NODE_ENV=production npm run build

echo "==> restart PM2 ($PM2_NAME) — preserves existing env"
NODE_ENV=production pm2 restart "$PM2_NAME" --update-env
pm2 save

echo "==> PM2 status"
pm2 describe "$PM2_NAME" | head -25

echo "==> Deploy complete"
