# Nidhi Parab

Personal site for [nidhiparab.github.io](https://nidhiparab.github.io). The app is a Create React App project in `frontend/`. GitHub Pages is updated from the `gh-pages` branch by the deploy scripts, not by committing the `build` folder.

## Run locally

```bash
cd frontend
npm install
npm start
```

The portfolio opens at [http://localhost:3000](http://localhost:3000).

The second-brain page (`/second-brain`) is included only when `REACT_APP_ENABLE_SECOND_BRAIN=true`. For local development, copy the example env file:

```bash
cp .env.development.local.example .env.development.local
```

`.env.development.local` is gitignored. `npm start` reads it. A production build does not, so the default `npm run build` leaves that route out.

## Deploy

From `frontend/`:

| Command | What it publishes |
| --- | --- |
| `npm run deploy` | Portfolio only. Builds, copies `index.html` to `404.html`, then pushes `build/` to the `gh-pages` branch. |
| `npm run deploy:second-brain` | Portfolio plus `/second-brain`, with the same `404.html` fallback so GitHub Pages can serve that client-side route. |

In the repository settings, GitHub Pages needs to publish the `gh-pages` branch. `main` only contains the source, under `frontend/`.

## Layout

```
frontend/
  public/          static files copied into the build (resume, icons, index.html)
  scripts/         production build helpers for the second-brain deploy
  src/
    components/    portfolio sections and second-brain UI
    data/          second-brain content (read, concepts, watch)
    pages/         portfolio and second-brain routes
```

## What stays off GitHub

`frontend/.gitignore` already excludes `node_modules/`, `build/`, and `.env*.local`. Keep it that way. Generated files and local env files should not be committed. The example env file is safe to commit; it only holds the feature flag.
