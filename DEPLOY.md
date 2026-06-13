# Deploying Pulse (free, ~3 minutes)

Pulse is a standard Next.js app with no backend — it deploys to **Vercel** with zero config.

## One-click via GitHub

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Pulse: analytics dashboard"
   git branch -M main
   git remote add origin https://github.com/<you>/pulse.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new → import the `pulse` repo → **Deploy**.
3. You get a live URL like `https://pulse-<you>.vercel.app`.

## Vercel CLI

```bash
pnpm i -g vercel
vercel --prod
```

## Notes

- No environment variables or database required — all data is in `src/lib/data.ts`.
- Charts render client-side (Recharts); everything else is server-rendered/static.
