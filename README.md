# Fabric Website

Website for M/S. Abdul Kayum Mohammed Salar (Wholesale Suiting & Shirting Merchants).

## Run locally
```
npm install
npm run dev
```
Open the local URL it prints (usually http://localhost:5173).

## Deploy for free — Vercel (recommended)
1. Push this folder to a new GitHub repo.
2. Go to vercel.com, sign up with your GitHub account (free).
3. Click "Add New Project", pick this repo.
4. Vercel auto-detects Vite — just click Deploy.
5. You get a free live URL like `fabric-website.vercel.app` in about a minute.
   Every future `git push` auto-redeploys it.

## Deploy for free — Netlify (alternative)
1. Run `npm run build` locally — this creates a `dist` folder.
2. Go to netlify.com, drag and drop the `dist` folder onto the dashboard.
3. Free live URL is generated instantly.

## Deploy for free — GitHub Pages (alternative)
1. `npm install gh-pages --save-dev`
2. Add to `vite.config.js`: `base: '/your-repo-name/'`
3. Add to `package.json` scripts: `"deploy": "vite build && gh-pages -d dist"`
4. Run `npm run deploy`
5. Enable Pages in repo Settings → Pages → source: `gh-pages` branch.
