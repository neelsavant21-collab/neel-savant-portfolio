# Neel Savant — Portfolio (React + Vite)

## Run locally
Requires Node 18+.
```
npm install
npm run dev        # http://localhost:5173
```
## Production build
```
npm run build      # outputs /dist
npm run preview
```
## Deploy free
- **Netlify / Cloudflare Pages / Vercel:** push to GitHub → "Import project" → build command `npm run build`, output dir `dist`.
- **Quick drag-and-drop:** run `npm run build`, then drop the `dist` folder on app.netlify.com/drop.
- **GitHub Pages:** upload `dist` contents to a repo and enable Pages (build uses relative paths).

## Edit content
All text, price, links and email are the constants at the top of `src/App.jsx`.
Videos live in `public/videos` (compressed 720p/480p, no audio) with `public/posters` thumbnails; they only download when scrolled near.
