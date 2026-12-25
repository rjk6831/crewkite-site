# crewkite.dev

The website for [CrewKite](https://github.com/rjk6831/crewkite). It is a static Astro site served by one Cloudflare Worker with static assets.

## What runs where

- `src/` holds the pages. Astro builds them to plain HTML and CSS with no framework code in the browser.
- `public/site.js` is the only script on the page: the theme toggle, copy buttons, section links, setup tabs, the small demos, the larger-picture dialog, section reveals and the two replays. Every page works without it.
- `src/data/` holds the copy, the release facts and the picture list, so a release changes data files before it changes a page.
- `worker/index.js` serves the build and adds what a static file cannot:
  - `/api/latest` reads the latest GitHub release and its `SHA256SUMS` and caches the result for ten minutes. It falls back to the version in `src/data/release.js` when GitHub has no release.
  - `/latest` redirects to the right download for the visitor's platform.
  - `/docs` and `/changelog` redirect to the repository.
  - crewkite.app, www.crewkite.app and www.crewkite.dev redirect to crewkite.dev with the path kept.
  - Browsers keep pictures and clips for 30 days, so `scripts/postbuild.mjs` adds `?v=` and a hash of the file to each address. Clips answer byte ranges, which Safari needs before it plays them.
  - Pages get the version, release date, file sizes and checksums written in at the edge, so they show on first paint with no request from the browser.
  - Every response carries the security headers. The CSP allows only the inline theme script by hash, which `scripts/postbuild.mjs` computes at build time.

The GitHub API allows 60 unauthenticated calls an hour per IP, and Worker egress IPs are shared. Set a fine-grained, read-only token as the `GITHUB_TOKEN` secret (`npx wrangler secret put GITHUB_TOKEN`) to lift that limit. Without it, the release lookup falls back to the `releases/latest` redirect, the `SHA256SUMS` file and a HEAD request per file, which needs no API call but has no release date.

Downloads link to fixed asset names under `releases/latest/download/` on GitHub. The site never hosts a binary.

## Develop

```sh
npm install
npm run build
npx wrangler dev
```

`npm run check` runs the copy, token and picture rules over the built pages. `npm test` runs the Worker tests, and the page tests too when Playwright is installed.

## Deploy

```sh
npm run deploy
```

`wrangler.jsonc` routes crewkite.dev, www.crewkite.dev, crewkite.app and www.crewkite.app to the Worker as custom domains. Both zones are in the same Cloudflare account.

For a new release, set the version in `src/data/release.js`. Once the GitHub release is public, run `npm run fill:release` to write its commit, date, sizes and checksums, then `npm run build` and `npm run check:release` before you deploy. It fails while a release fact or a picture slot is still a placeholder.

Planned parts of the line are in `src/data/line.js`, each with the release it ships in and both wordings. When that release is out, check the `live` words against it and set `checked: true`: the homepage, the safety page and the FAQ answer follow. `npm run check:release` fails while a part that is due is unchecked. `LINE_AS_OF=1.2.0 npm run build` shows the pages as they would read at that release.

The lead picture under the hero is a slot. Add a clip named `showcase` to `CLIPS` in `src/data/media.js` and it plays there. Until then the full window picture stands in.

## License

Apache License 2.0. See [LICENSE](LICENSE).
