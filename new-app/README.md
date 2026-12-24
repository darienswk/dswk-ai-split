# New app

React app built with Vite. Run these from this folder:

- `npm install`: install dependencies
- `npm run dev`: start the dev server
- `npm run build`: build to `dist/`
- `npm run lint`: lint

## Switching which app is published

Pushing to `main` publishes one app to GitHub Pages, chosen by `ACTIVE_APP` in
`.github/workflows/deploy.yml`:

- `new`: this app
- `original`: the original app at the repository root

Both apps publish to the same URL.
