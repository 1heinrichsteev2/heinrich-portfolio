# Deploying to Netlify

This project is a **Next.js 15 (App Router)** site. It uses the official
Next.js Runtime on Netlify, configured in `netlify.toml`. No manual dashboard
configuration is required.

## Why the previous deploy failed

The old `netlify.toml` set `publish = ".next"`. With the Next.js Runtime plugin,
you must **not** set a publish directory — the plugin configures it automatically.
Hardcoding `.next` made Netlify try to serve the raw build folder as static files,
which fails. That line has been removed.

## Deploy via Git (recommended)

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Netlify auto-detects Next.js. Leave the build settings as-is:
   - **Build command:** `npm run build`  (already set in `netlify.toml`)
   - **Publish directory:** leave **blank** (the plugin handles it)
4. Click **Deploy**. Done — no extra configuration needed.

## Deploy via Netlify CLI (alternative)

```bash
npm install -g netlify-cli
netlify login
netlify init        # link or create a site
netlify deploy --build --prod
```

## After deploying

Set your real domain in one place so SEO/sitemap/OG tags are correct:
- Edit `src/data/content.ts` → change the `url:` value in the `SITE` object to your
  live URL (e.g. `https://your-site.netlify.app` or a custom domain).
- Update the `Sitemap:` line in `public/robots.txt` to match.

## Notes

- **Node version** is pinned to 20 via `netlify.toml` and `.nvmrc`.
- Do **not** add `output: "export"` to `next.config.mjs` — it would disable
  image optimization and the dynamic project routes on Netlify.
- The `@netlify/plugin-nextjs` plugin is installed automatically by Netlify from
  the `[[plugins]]` entry in `netlify.toml`; you don't need to add it to
  `package.json`.
