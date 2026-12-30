# crewkite.dev

The website for [CrewKite](https://github.com/rjk6831/crewkite). It is a static Astro site served by one Cloudflare Worker with static assets.

## What runs where

- `src/` holds the pages. Astro builds them to plain HTML and CSS with no framework code in the browser.
- `public/site.js` is the only script on the page: the theme toggle, copy buttons, section links, setup tabs, the small demos, the larger-picture dialog, section reveals and the two replays. Every page works without it.
- `src/data/` holds the copy, the release facts and the picture list, so a release changes data files before it changes a page.
- `worker/index.js` serves the build and adds what a static file cannot:
  - `/api/latest` reads the latest GitHub release and its `SHA256SUMS` and caches the result for ten minutes. If the lookup fails, the Worker returns the published version in `src/data/release.js`. If that version is still on hold, both release endpoints return HTTP 503.
  - `/latest` sends a Mac to the latest GitHub installer. Linux visitors choose a package on the site for the version listed there. Other visitors get the download page.
  - The home page shows the Mac preview and the Linux packages together. Linux visitors see Linux first. The regular Mac link still names the published tag. The preview leads to the backup instructions before the disk image.
  - `/docs` and `/changelog` redirect to the repository.
  - crewkite.app, www.crewkite.app and www.crewkite.dev redirect to crewkite.dev with the path kept.
  - Browsers keep pictures and clips for 30 days, so `scripts/postbuild.mjs` adds `?v=` and a hash of the file to each address. Clips answer byte ranges, which Safari needs before it plays them.
  - The Worker fills in release details only for the version the page describes. A newer release keeps its own upgrade instructions and checksums.
  - Every response carries the security headers. The CSP allows only the inline theme script by hash, which `scripts/postbuild.mjs` computes at build time.

The GitHub API allows 60 unauthenticated calls an hour per IP, and Worker egress IPs are shared. Set a fine-grained, read-only token as the `GITHUB_TOKEN` secret (`npx wrangler secret put GITHUB_TOKEN`) to lift that limit. Without it, the release lookup falls back to the `releases/latest` redirect, the `SHA256SUMS` file and a HEAD request per file, which needs no API call but has no release date.

On the download page each installer and its checksum file link to the same GitHub tag. The separate `/latest` shortcut follows the newest release for a Mac. A page left open during an update still downloads the version it shows. The site never hosts a binary.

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

When you set a new version in `src/data/release.js`, set `published` and `notarized` to `false`. Once the GitHub release is public, run `npm run fill:release` to write the commit, date, sizes and checksums. The command leaves both flags alone.

Check the public tag and its five downloads before you set `published` to `true`. Match the DMG checksum to the build that passed signing and notarization before you set `notarized` to `true`. Run `npm run build` and `npm run check:release` before deploying. The check reads the generated pages. It cannot verify an Apple ticket.

Planned parts of the line are in `src/data/line.js`, each with the release it ships in and both wordings. When that release is out, check the `live` words against it and set `checked: true`: the homepage, the safety page and the FAQ answer follow. `npm run check:release` fails while a part that is due is unchecked. `LINE_AS_OF=1.2.0 npm run build` shows the pages as they would read at that release.

The lead picture under the hero is a slot. Add a clip named `showcase` to `CLIPS` in `src/data/media.js` and it plays there. Until then the full window picture stands in.

## License

Apache License 2.0. See [LICENSE](LICENSE).
