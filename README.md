# nidhi parab

hi, i'm nidhi. this repo is my personal site: [nidhiparab.github.io](https://nidhiparab.github.io).

i'm an ai engineer, and still very much a work in progress. i'm drawn to systems that have to hold up under pressure, whether that's technology, markets, or people, and to the stretch where an idea becomes something someone can actually use. the portfolio is where i keep that work: what i've built, where i've been, and the things i'm still figuring out.

there is a second home on the same site. [second brain](https://nidhiparab.github.io/second-brain) is the notebook i wish i had kept earlier. it is what i read, concepts that shape how i think, and what i watch. the concepts page is a map: categories across the top, notes you can open, and links between ideas that keep showing up together. i add to it when something sticks, not when it looks finished.

the app lives in `frontend/`. GitHub Pages publishes the `gh-pages` branch. `main` is the source.

## second brain

live: [https://nidhiparab.github.io/second-brain](https://nidhiparab.github.io/second-brain)

three shelves:

- **read.** books and essays, with a status and a note on why they stayed with me.
- **concepts.** short notes on systems, engineering, and the ideas i keep coming back to, linked to each other.
- **watch.** talks and videos worth returning to.

the notes themselves are json in `frontend/src/data/second-brain/`. a new entry is a new object in `read.json`, `concepts.json`, or `watch.json`.

locally, `/second-brain` is on only when `REACT_APP_ENABLE_SECOND_BRAIN=true`. copy the example env file so `npm start` picks it up:

```bash
cd frontend
cp .env.development.local.example .env.development.local
```

`.env.development.local` stays off git. a normal production build does not read it, so `npm run build` leaves the route out. `npm run deploy:second-brain` is the build that includes it.

## run locally

```bash
cd frontend
npm install
npm start
```

the portfolio opens at [http://localhost:3000](http://localhost:3000). with the env file above, the second brain is at [http://localhost:3000/second-brain](http://localhost:3000/second-brain).

## deploy

from `frontend/`:

| command | what it publishes |
| --- | --- |
| `npm run deploy` | the portfolio. builds, copies `index.html` to `404.html`, then pushes `build/` to `gh-pages`. |
| `npm run deploy:second-brain` | the portfolio and `/second-brain`, with the same `404.html` fallback so GitHub Pages can serve that route. |

in the repository settings, GitHub Pages needs to publish the `gh-pages` branch.

## layout

```
frontend/
  public/          static files copied into the build (resume, icons, index.html)
  scripts/         production build helpers for the second-brain deploy
  src/
    components/    portfolio sections and second-brain UI
    data/          second-brain content (read, concepts, watch)
    pages/         portfolio and second-brain routes
```

`frontend/.gitignore` already excludes `node_modules/`, `build/`, and `.env*.local`. the example env file is safe to commit. it only holds the feature flag.
