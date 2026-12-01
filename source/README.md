# anuprijal.com

Personal site — React + Vite + Framer Motion.

## Run it
    npm install
    npm run dev        # http://localhost:5173

## Make it yours
- **All text** lives in `src/data.js` (email, contact links, story timeline).
- **Your photo:** save a portrait as `public/anup.jpg`. Until then a styled placeholder shows.
- **Colours / fonts:** top of `src/index.css` (`--paper`, `--ink`, `--vermilion`, `--pine`, `--saffron`).

## Deploy
    npm run build      # outputs dist/

- **Vercel / Netlify:** import the repo, framework = Vite, build `npm run build`, output `dist`. Then add anuprijal.com under Domains.
- **cPanel / any static host:** upload the contents of `dist/` to `public_html`.

Animations respect the visitor's "reduce motion" OS setting.
