# EVWheelz Hostinger VPS Deployment

Target server:

- Ubuntu 24.04 LTS
- Nginx reverse proxy
- Node.js 22 LTS
- PM2 process manager
- Supabase for PostgreSQL, Auth and Storage
- Domain: `evwheelz.in`
- VPS IP: `187.127.139.58`
- GitHub repository: `https://github.com/navinalbinfotech-blip/evwheels.git`

## First-time server setup

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git unzip ufw nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## App deploy

```bash
sudo mkdir -p /var/www/evwheelz
sudo chown -R $USER:$USER /var/www/evwheelz
git clone https://github.com/navinalbinfotech-blip/evwheels.git /var/www/evwheelz
cd /var/www/evwheelz
npm ci
npm run check:prod
pm2 start ecosystem.config.cjs
pm2 save
```

## Nginx

Copy `deployment/hostinger-nginx.conf` to `/etc/nginx/sites-available/evwheelz` and enable it.

```bash
sudo ln -s /etc/nginx/sites-available/evwheelz /etc/nginx/sites-enabled/evwheelz
sudo nginx -t
sudo systemctl reload nginx
```

## Required environment

Copy `.env.example` to `.env.production` and fill production values before building.

Minimum production values:

```env
NEXT_PUBLIC_SITE_URL=https://evwheelz.in
NEXT_PUBLIC_SUPPORT_EMAIL=support@evwheelz.in
NEXT_PUBLIC_SUPABASE_URL=https://dcshxbxsamlwwwdgymbl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_apZhKGA_9d58BHHce9zcrg_46XYGQAa
```

## Repeat deploy after code changes

After pushing to GitHub, run on the VPS:

```bash
cd /var/www/evwheelz
bash deployment/deploy.sh main
```

## Production checklist

See `deployment/PRODUCTION_CHECKLIST.md`.

## Local push to GitHub

Run these commands from the project folder on your computer:

```bash
cd C:\Users\NAVIN-KELVIN\Documents\Codex\2026-06-28\pl
git init
git branch -M main
git remote add origin https://github.com/navinalbinfotech-blip/evwheels.git
git add .
git commit -m "Initial EVWheelz platform baseline"
git push -u origin main
```
