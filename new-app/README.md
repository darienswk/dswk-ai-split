# Wedding planner

React app built with Vite, using Firebase for sign-in and data. Run these from this folder:

- `npm install`: install dependencies
- `npm run dev`: start the dev server
- `npm run build`: build to `dist/`
- `npm run lint`: lint

## Firebase

The app uses the same Firebase project and settings as the original app: `.env` at the
repository root locally, and the `REACT_APP_FIREBASE_*` secrets on GitHub. Data is stored
in the `wedding` field of `users/{uid}` in Firestore.

## Switching which app is published

Pushing to `main` publishes one app to GitHub Pages, chosen by `ACTIVE_APP` in
`.github/workflows/deploy.yml`:

- `new`: this app
- `original`: the original app at the repository root

Both apps publish to the same URL.
