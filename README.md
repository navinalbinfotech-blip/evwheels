<<<<<<< HEAD
"# evwheels" 
=======
# EVWheelz Platform

EVWheelz is an electric vehicle marketplace and station finder for India. This repository is the first development baseline for the MVP described in the BRD, FSD, HLD and TSD.

## Stack

- Next.js 14 App Router
- React 18
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL, Auth and Storage
- Hostinger VPS deployment with Nginx and PM2

## MVP modules

- EV car and scooter listings
- Vehicle comparison
- EV charging station city pages
- Dealer portal shell
- Admin CMS shell
- Supabase schema baseline
- Hostinger deployment config

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run typecheck
npm run build
```

## Deployment

See `deployment/DEPLOYMENT.md`.
>>>>>>> 14bc898 (Initial EVWheelz platform baseline)
