# schist-website

The marketing site for [Schist](https://schist.app), the open source photo gallery, editor and page layout app.

The site is a single static page. React is used only as a build-time templating
language: `build.ts` renders `HTMLDocument.tsx` to a string with
`react-dom/server` and writes it to `public/index.html`. There is no client-side
React and no hydration — the small amount of runtime behaviour (platform
detection for the download button, the Linux download modal, fetching the latest
release tag from the GitHub API) ships as inline `<script>` tags that are
minified at build time.

Cloudflare Workers serves `public/` as static assets on `schist.app`.

## Requirements

- [Bun](https://bun.sh)
- A Cloudflare account, for `dev` and `deploy`

## Getting started

```sh
bun install
make dev
```

`make dev` builds `public/index.html` and then starts `wrangler dev`.

## Scripts

| Command | Description |
| --- | --- |
| `make build` | Render `HTMLDocument.tsx` to `public/index.html`. |
| `make dev` | Build, then serve locally with `wrangler dev`. |
| `make deploy` | Build, then publish to Cloudflare with `wrangler deploy`. |

Note that `public/index.html` is generated and git-ignored, so a build must run
before anything can serve the site.

## Layout

```
build.ts              Renders the document and writes public/index.html
HTMLDocument.tsx      <html>: meta tags, root styles, page composition
components/
  Header.tsx          Logo and navigation
  DownloadButton.tsx  Platform detection + latest-release lookup (inline JS)
  LinuxDownloadModal.tsx  Per-distro download options
  Main.tsx            Library features, photo comparison, edits, Cloud and file support
  Tour.tsx            Workspace tour, photo slider and shared preview dialog
  Backers.tsx         Live backer logos by tier and one-time backing link
  Footer.tsx          Attribution
  Icon.tsx            Shared app icon and favicon
utils/minifiers.ts    cssMinify / jsMinify / svgDataURI template tags
public/               Shared studio.css, app icons, fonts and photographs
  tour/               Cropped Schist desktop captures from the sample library
```

The shared layout lives in `public/studio.css`. See [photo credits](PHOTOS.md) for the example collection. Keep the two Schist icons in sync with `assets/logo/` in the desktop repository.

Component styles and scripts can also be written as tagged
template literals so they are minified as the page is rendered:

```tsx
const styles = cssMinify`
    header { text-align: center; }
`;
```

`svgDataURI` does the same for SVG, encoding it as a `data:` URI so icons need no
extra requests.

## Backers feed

The Backers section fetches `https://backers.schist.app/api/backers` in the
browser. Active backers appear under their tier, ordered by tier price, with
logos selected using the visitor's light/dark color preference (Bronze lists
names only). Names and
website links remain visible if a logo fails to load. The backing links work
without JavaScript and remain visible when the feed is empty or unavailable.
No API key, build-time fetch, or redeploy is needed when backers change.

## Schist Cloud discovery

`public/.schist/auth-urls.json` serves the Cloud authentication and code-exchange
URLs at `https://schist.app/.schist/auth-urls.json`, so the desktop app can use
`schist.app` as its provider domain. It returns JSON directly because the desktop
client does not follow discovery redirects. Keep these URLs aligned with
`https://cloud.schist.app/.schist/auth-urls.json`.

## License

MIT — see [LICENSE](LICENSE). Copyright (c) 2026 Infrawrench LLC.
