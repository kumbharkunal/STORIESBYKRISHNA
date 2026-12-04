# Stories By Krishna Ghodmare: demo homepage

A one-page site for **Stories By Krishna Ghodmare**, a wedding photo and film studio in Maharashtra, India ([@storiesbykrishnaa.in](https://www.instagram.com/storiesbykrishnaa.in/)). It is a pitch demo. If the studio likes it, it becomes the start of their full site.

- **Live:** https://storiesbykrishna.vercel.app
- **Repo:** https://github.com/kumbharkunal/STORIESBYKRISHNA
- **Search engines:** the site is `noindex, nofollow` until the studio approves using its photographs publicly (`flags.indexable` in `src/content/site.ts`).

**The idea:** the page opens like a wedding film's title card. A sindoor cloth (the antarpat) drops, and the first photograph develops from safelight red into colour. The studio's couples then read like a storybook in nine chapters, numbered in Devanagari.

## Stack

| Piece | What it does |
|---|---|
| Next.js 16 (App Router, Turbopack), React 19 | Server-rendered page; client code only where something moves or responds |
| Tailwind CSS 4 | Tokens and layout (`src/app/globals.css`) |
| GSAP 3.15 (core + ScrollTrigger) | Scroll scrubs, the Stories track, the menu sheet, the marquee |
| Lenis 1.3 | Smooth wheel scrolling, driven by the GSAP ticker. Not loaded under reduced motion; touch keeps native scrolling |
| OGL | The hero's WebGL develop, on capable desktops only (phones get a CSS develop) |
| Playwright, axe-core, Lighthouse | Tests and audits |

The intro runs in CSS from the first paint. GSAP and Lenis load at the first sign of a person (pointer, touch, wheel, key or scroll), or 6 s after load once the browser is idle. Each section then sets up its motion only when you scroll near it (`src/lib/motion.ts`).

## Getting started

Needs Node 20.9 or later.

```bash
npm install
npm run dev            # http://localhost:3000
```

The first `dev` or `build` downloads the display and text fonts from Fontshare (see Licences).

Production build and tests:

```bash
npm run build
npm run start -- -p 3100
npx playwright test    # desktop Chrome, Pixel 7, iPhone 14 (WebKit)
```

The tests start the server on port 3100 if it isn't already running. Run `npx playwright install chromium webkit` once if the browsers are missing.

| Script | Does |
|---|---|
| `npm run dev` | Dev server (fetches fonts first) |
| `npm run build` | Production build (fetches fonts first) |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |
| `node scripts/process-images.mjs` | Rebuilds every image from `assets-src/` (below) |
| `node scripts/make-wordmark.mjs` | Redraws the wordmark paths |
| `node scripts/measure-js.mjs [url]` | Gzipped JavaScript a Pixel 7 loads on first visit (needs the production server) |
| `npm run warm:images [-- url]` | Asks the deployed image optimizer for every size of every photo, so no visitor waits for a first-time encode. Run after a deploy that adds or changes images |

## Where things live

```
src/app/            layout, page, 404, robots, sitemap, OG image, globals.css (tokens and motion CSS)
src/components/     nav, sections (one file per chapter), motion helpers, ui (Button, Lightbox)
src/content/        site.ts (copy, chapters, contact, flags, TODO list), stories.ts, services.ts (services
                    and films), gallery.ts, images.generated.ts (written by the image script)
src/lib/            motion.ts (lazy GSAP and per-section setup), scroll.ts, gsap.ts, ease.ts
assets-src/         manifest.json (every image, its crop and alt text), ai/ (source PNGs)
public/             images/ig, images/ai, videos (film loops), brands (logos)
DESIGN.md           the design system; DECISIONS.md: every decision and why
IMAGE_PROMPTS.md    prompts for the six AI images
```

Copy lives in `src/content/site.ts`. Change words there, not in the components.

## Swapping images

Every photograph is listed in `assets-src/manifest.json` with its source file, crop and alt text. The script reads it and writes JPEG masters (2000 px long edge at most) to `public/images/`. It also writes `src/content/images.generated.ts` with each image's size, alt text and a loading tone. Next.js serves AVIF or WebP at the sizes each section asks for.

1. Put the new file in `assets-src/ig/` (studio photos) or `assets-src/ai/` (textures). `assets-src/ig/` is gitignored, so keep originals somewhere safe.
2. Edit its entry in `manifest.json`: `file`, then `alt`, then `crop` if needed. A crop is one of:
   - `{ "aspect": "4:5", "focus": [0.5, 0.4] }`: a 4:5 box around a focal point
   - `{ "left", "top", "width", "height" }`: an exact rectangle
   - `{ "inset": [top, right, bottom, left] }`: trims a baked-in border
3. Run `node scripts/process-images.mjs`.
4. Check the page at 390 px and 1440 px wide.
5. After deploying, run `npm run warm:images`. A photo's first AVIF encode on Vercel takes about a second; the warmed copies are kept across deployments.

Keep the `name` the same and nothing else needs to change. The film loops in `public/videos/` are muted H.264 MP4s, about 8 s each and under 2.5 MB. Their posters are listed in `src/content/services.ts`.

**Rules for photographs:**
- Only use the studio's own work. Posts led by another account without a studio credit stay out.
- The six AI images never show people and are never presented as the studio's work.

## Before going live

1. Work through the TODO(client) list below with the studio.
2. Swap in the studio's original high-resolution photos and films.
3. Set `flags.indexable` to `true` in `src/content/site.ts`. That drops `noindex` from the page's metadata.
4. Have the studio download its own copies of Zodiak and Satoshi from Fontshare (free under the ITF licence; see Licences).

## TODO(client)

Nothing on this list appears on the site as fact. Each item is either left out or worded neutrally until the studio confirms it. The same list is in `src/content/site.ts` (`todos`).

| Item | Status |
|---|---|
| Indexing | Ships with `noindex`. Flip `flags.indexable` once the studio approves photo use |
| Base city | Unconfirmed, so the site says "Maharashtra, India". Wani is the most-tagged place |
| WhatsApp | Assumed that 9921904785 is on WhatsApp (the form and buttons use it) |
| Phone | One caption (Dec 2025) gives 9921904747; the bio and other captions give 9921904785 |
| Krishna's title | The site says "Wedding photographer" (his own bio). Founder or lead title unconfirmed |
| Personal account | Whether to link @kriishhhnaa_ and show a photo of Krishna (an AI still life stands in) |
| Marathi | Native-speaker check of the Marathi lines and the antarpat reference |
| Process | Confirm the four steps and what is delivered. No durations or prices are shown |
| Collab posts | Sets posted by @gs__photoworks_ without a studio credit are not used |
| Facebook | No official page found. The icon is wired but hidden (`flags.showFacebook`) |
| Originals | The Instagram files are 1080–1440 px. Ask for the original photos and films |
| Fonts | The studio should get its own copies of Zodiak and Satoshi from fontshare.com |
| Not shown | Years in business, prices, team, address, reviews, awards and counts: none verified, none shown |

## Credits and licences

**Photographs and films:** all photographs and film loops of people are the work of Stories By Krishna Ghodmare, taken from the studio's public Instagram for this pitch. They belong to the studio.

**AI images:** six textures and still lifes (silk, camera, ritual flat lay, bokeh, darkroom, marigold petals), generated in ChatGPT from the prompts in `IMAGE_PROMPTS.md`. Five are on the page; the ritual flat lay is kept for later pages.

**Fonts:**
- **Zodiak and Satoshi** by the Indian Type Foundry, under the ITF Free Font License 2.0 (included in Fontshare's download). The licence allows commercial use and self-hosting. It does not allow modifying the files or redistributing them through a public repository. So the `.woff2` files are gitignored, and `scripts/fetch-fonts.mjs` downloads the official files untouched before each dev run and build.
- **Tiro Devanagari Marathi** (Marathi lines and numerals), SIL Open Font License 1.1, via `next/font/google`.
- **Tinos** (`@fontsource/tinos`, OFL 1.1 per the package): its outlines were used to draw the wordmark paths. The site doesn't load the font.

**Logos:** Instagram, WhatsApp, Threads and Facebook logos are the original brand SVGs from [thesvg.org](https://thesvg.org), unmodified. They are trademarks of their owners.

**Icons:** [Phosphor Icons](https://phosphoricons.com) (MIT).

**Code libraries:**
- GSAP: the [Standard "no charge" licence](https://gsap.com/standard-license), which covers commercial use.
- Lenis, Next.js, React, Tailwind CSS and clsx: MIT.
- OGL: Unlicense.
