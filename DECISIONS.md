# Decisions

Each entry: the decision, then why. Newest phase last. Progress is tracked at the bottom.

## Phase 0 (discovery, 1 Dec 2026)

- **Concept kept: "Darkroom to Daylight".** The studio logo is already a title card (white serif on black) and their strongest frames are low-key bridal portraits in deep reds.
- **Preloader exit is the antarpat being lowered**, not a slide-up. It is the first-look moment of a Marathi wedding. TODO(client): native-speaker check of tone.
- **Only studio-authored or studio-credited posts are used.** 19 posts led by @gs__photoworks_ carry no studio credit in the caption; 8 credit @mg_clicks__07; 4 are DK Clicks; 1 credits @frame_and_stories. None of these are used.
- **Marathi line is the studio's own caption**, "सात वचने, एक नातं / जन्मोजन्मीची साथ", split over two lines instead of the em dash. It replaces an invented line.
- **Not used as wedding copy:** "तयारी ला लागा, मी येतोय" (a Ganpati-arrival reel) and "Welcome to the magical land of Krishna" (a Janmashtami baby shoot). Also not used: "Not just a story, but a beautiful beginning" (fails stop-slop).
- **Type: Zodiak (display) + Satoshi (text), Tiro Devanagari Marathi for Marathi only.** Set side by side with Bodoni Moda and Gambetta against their "PRIYA" overlay; Zodiak at 150–300 matched best. Both families are from the Indian Type Foundry.
- **Variable font files, at most 4 files** (awwwards and taste-skill caps).
- **Fontshare .woff2 files are gitignored and fetched at build time.** ITF Free Font License 2.0 forbids redistribution through public repositories and forbids subsetting. The repo is public.
- **Secondary text on bone uses umber #6B6158.** Smoke on bone is 2.6:1 and fails AA.
- **No kicker above headings.** The hero's descriptor is a corner dateline. Section headings carry their Devanagari numeral inline. (impeccable's one hard ban.)
- **No scroll cue.** Flagged by scroll-craft and genjutsu; the cut-off side prints already invite scrolling.
- **Pause controls on the marquee and film loops** (WCAG 2.2.2). A designed 404 page (awwwards skill).
- **Motion (the library) is lazy-loaded and limited to nav indicator, menu icon and button states.** If it janks or breaks the JS budget, the indicator moves to GSAP.
- **Behind the lens uses the AI camera still life.** No studio frame shows Krishna working; his personal account is TODO(client).
- **Facebook icon hidden** (no official page found), wired in config.
- **Full name everywhere.** Name collisions exist: a Bangalore "Storiesbykrishna Photography" and "Krishna Mohurle Photography" in Wani.

## Phase 1 (tooling)

- Vercel CLI 65.14 → 68.0.0, Bun 1.4.4 → 1.4.5, yt-dlp → 2026.11.23. awwwards-mcp, playwright and ffmpeg-static installed globally.
- The awwwards and getdesignmd MCP servers already existed and were connected, so they were verified, not re-added.
- All 15 skill installs from the brief exited 0. The ui-ux-pro-max and nateherk-design plugins were skipped: their skills were already installed. The vercel plugin was already installed and the CLI already logged in.
- ffmpeg: no winget install. ffmpeg-static's binary (`%APPDATA%\npm\node_modules\ffmpeg-static\ffmpeg.exe`) is available if reel clips can be fetched.

## Phase 2 (scaffold)

- create-next-app 16.4.6 ships Tailwind 4.3.3 through `@tailwindcss/turbopack` (no PostCSS config), with `cacheComponents: true` and `partialPrefetching: true`. Kept: the page is fully static, so it prerenders to a static shell.
- Next 16: `priority` on next/image is deprecated. The hero LCP image uses `fetchPriority="high"` with `loading="eager"`, as the bundled docs recommend. `images.qualities` is required (default `[75]`).
- The bundled docs say nothing about "First Load JS" in `next build`. First-load JS is measured with `scripts/measure-js.mjs` and Lighthouse instead.

## Phase 3 (assets)

- **Instagram frames:** 42 frames from 23 studio-authored or studio-credited posts, downloaded with curl straight after reading each signed URL in Chrome. No cookies were sent. Instagram served originals of up to 3277×4096 for some posts; the pipeline caps masters at 2000 px.
- **Baked-in borders cropped:** the Sakshi & Rushikesh set has a white frame (10 px, and 22 px on the 1440 px frame), and the Aishwarya frame has a red border plus a caption, removed with insets in `assets-src/manifest.json`.
- **Films are 16:9, not 9:16.** All five usable reels are landscape. Two were posted sideways (landscape footage turned 90° inside a portrait frame) and are rotated upright. Cropping 16:9 to 9:16 would throw away two thirds of each frame.
- **Films link to the full reel on Instagram** instead of opening an 8 s clip in a lightbox. Loops are muted H.264, 8 s, 368 KB–1.5 MB (budget 2.5 MB), cut with ffmpeg-static; yt-dlp worked without cookies. The low-res "Mayuri wedding highlights" reel (638×360) was dropped.
- **Wordmark:** Tinos via opentype.js. opentype.js 2.x returns y-up glyph paths, so they are mirrored around the baseline. Tuned to the logo measured in-page at 1080 px: text 69.3% of the tile, baselines 1.39 cap heights apart, tracking −0.022em, block 2.4% below centre.
- **AI images:** six images made in ChatGPT, all without people, one new chat each. One extra generation was spent when a misplaced click sent the camera prompt into a second chat. Behind the lens shows the AI still life with a visible "AI-generated still life" caption, so it is never presented as the studio's work.

## Phase 4 (design system)

- **DESIGN.md** is written in the Stitch spec format (gstack marker, front matter, Decisions Log, the desktop/touch/reduced-motion table).
- **Tokens** live in `globals.css` under `@theme inline`; z-index and grain are CSS variables.

## Phase 5–6 (sections and motion, first pass)

- **Lenis is wired through `useLenis()`.** The first version read the instance from a ref before ReactLenis had created it, so wheel scrolling was captured and never animated.
- **`usePrefersReducedMotion` uses `useSyncExternalStore`.** The React compiler lint forbids setState in effects. The server snapshot is "reduce", so nothing loops before hydration.
- **Services:** on desktop each row is a WhatsApp link (keyboard users get a real action); the accordion button exists only below 1024 px.
- **Process:** panels stack with CSS sticky, which keeps the page at two ScrollTrigger pins. The covered card dims through an ink overlay, because dimming the card's own opacity showed the panel beneath.
- **Cursor follower:** animates transform and opacity only (the first version animated width and height).
- **Petal overlay:** in the inquiry section it fades in from the right edge at 40%, so it never sits busy behind the contact buttons.
- **No kickers:** the "Behind the lens" label above the heading was removed; the heading is Krishna's name.
- **Story names:** sized in container-query units (`16cqi`) and stacked with a haldi dot. Card widths are also capped by viewport height so cards fit short screens.

## Phase 7 (mobile pass)

- **Phone hero:** the centre print is capped at `74svh × 0.8` wide, so the masthead and CTAs fit on short and landscape screens.
- **Phone print cycle:** it was a crossfade, which looked like a double exposure. It is now a clip-path wipe: each print wipes up over the last.
- **Link names:** links no longer carry an `aria-label` that differs from their visible text (axe label-content-name-mismatch, 21 nodes). Extra context is `sr-only` text inside the link.
- **Keyboard:** focusing anything in the pill brings it back if it was hidden on scroll.
- **iOS select:** `appearance: none` plus a drawn caret, and 16 px inputs so iOS never zooms.
- **Tests:** a Playwright suite (desktop Chrome, Pixel 7, iPhone 14 WebKit) covers overflow at 320–1440 px, menu ×20, anchors, the WhatsApp URL and axe.

## Phase 8 (performance)

Measured on the production build with Lighthouse 13.6 (mobile, simulated throttling) before and after each change.

**Baseline:** perf 73, LCP 5.0 s, TBT 350 ms, first-load JS 291.9 KB gzip.

**Changes:**
- **Motion (the library) removed.**
  - The nav indicator is a CSS clip-path measured in `useLayoutEffect`.
  - The menu icon and press states are CSS.
- **The intro is CSS** and plays without JavaScript: preloader cloth, counter (`@property`), hero characters, side prints, fades and the develop crossfade.
  - Everything is keyed to `--intro`: 1.55 s on a first visit, 0.15 s on return visits or after a skip.
- **GSAP and Lenis load on the first sign of a person** (pointer, touch, wheel, key or scroll), or 6 s after load once idle (`src/lib/motion.ts`).
  - The first version imported GSAP on mount, which defeated the schedule.
  - `html.motion-ready` marks the moment.
- **Below-the-fold sections use `content-visibility: auto`** until motion is ready, with measured heights as `contain-intrinsic-size`.
  - In a trace, first-frame style and layout fell from 83 ms to 17 ms.
  - The deferral lifts before any ScrollTrigger measures, so pins see the real layout.
- **Blur placeholders replaced by a flat tone per photo** (mean colour × 0.75, from the pipeline).
  - Each blur was an SVG document with a Gaussian filter, and about 65 of them were parsed before the first frame.
- **Images are passed from the server page**, each section getting only its own. The generated map never enters the bundle.
- **The WebGL develop runs only on capable desktops:** at least 1024 px wide, fine pointer, at least 4 cores, no Save-Data. It also has to be ready before the CSS develop starts. Phones always use the CSS develop.
- **Trimmed srcsets:** `deviceSizes` 384–1920 (masters are at most 2000 px), `imageSizes` 64/128/256.
- **The two decorative faces load after the first contentful frame** (`html.fonts-late`, layout.tsx).
  - These are Tiro Devanagari Marathi and Zodiak italic; on first visits the preloader hides the text that uses them.
  - Until then they use metric-matched stand-ins, and return visits apply them at once.
- **Loaded only when needed:**
  - The cursor chunk loads only on fine-pointer desktops, after motion.
  - The phone cycle's extra prints load once the cycle can run.
  - The menu's logos load on first open, because the closed sheet is invisible but in the viewport.
- **Tried and reverted: `experimental.inlineCss`.** Next 16 puts the stylesheet into the RSC payload twice, so the document grew from 43 KB to 68 KB gzip.

**Result (local, 3 runs):**

| Run | Perf | LCP | TBT | CLS | FCP | SI |
|---|---|---|---|---|---|---|
| Mobile | 91, 91, 91 | 3.3–3.4 s | 60–80 ms | 0 | 1.1 s | 3.3–3.5 s |
| Desktop | 96 | 0.9 s | — | — | — | — |

- First-load JS is 176.3 KB gzip (budget 180).
- Nothing lazy loads before an interaction.

**Known gap: simulated LCP is over the 2.5 s budget.** Observed LCP is about 0.66 s. The 3.3–3.4 s figure comes from how Lighthouse's simulator works:
- It counts every script that ran and every font that finished before the observed LCP.
- In headless Chrome on this machine, the first frame reaches the screen about 650 ms after it is painted (software GPU raster).
- So React DOM and the Next runtime (115 KB) are always inside the estimate, and no app-level change removes them.

## Phase 9 (QA)

Everything below was measured on the production build (`npm run build && npm run start -p 3100`).

**Jury round 1** (critic 6.65, estimate about 7.8; card in docs/qa/jury-round-1.md) and what changed because of it:
- **One numbering system.** Every section is a chapter numbered १–९ in page order (site.ts `chapters`), and the menu lists all nine, so it doubles as a table of contents. Process steps, the story index and counters use the same Devanagari digits (`src/lib/numerals.ts`).
- **Intro once, shorter, no counter.** The cloth drops at 0.95 s (`--intro` 1.3 s on a first visit, 0.15 s after). The 000 → 100 counter is gone; the caption is centred. The 404 marks the visit as seen, so going home from it never replays the curtain.
- **404:** the pill nav (wordmark and "Book a date"), a skip link, its own title, and links to three chapters.
- **Hover:**
  - Buttons fill like a print rising in the developer tray (`Button.tsx`); before, the outline buttons only changed a 1 px border.
  - Text links draw a hairline (`.link-line`, globals.css).
  - No cursor label sits over CTA text any more.
  - Each Instagram tile has one cue: the unmodified logo.
- **Services:**
  - The row's words render once; the desktop link and the phone accordion button are laid over them.
  - The preview print appears only on pointer movement, beside the pointer and never under it, so scrolling past a resting pointer shows nothing.
- **Stories:**
  - The section is held with CSS sticky instead of a ScrollTrigger pin, and its scroll runway is sized in CSS (see performance below).
  - The held header sits below the pill nav.
  - Each card's negative develops into colour as it crosses the screen.
- **Process:** four cards sized to their words, each sticking 1.1 rem lower than the last, so the steps already read stay as a pile of edges.
- **Footer:** an end card. The same logo as the nav, at about the size of their profile tile, draws in once with their line under it. Before, a full-width wordmark was scrubbed in under an h2-sized line, and at that size it read as a second logo.
- **Photo tones:** a loading frame is the photo's mean colour × 0.4 (was × 0.75), so it reads as shadow, not a grey card.
- **Instagram tile 4:** cropped above the burned-in "Soulmate" lettering.
- **SEO and markup:**
  - Canonical, robots.txt, sitemap.xml, and JSON-LD of verified facts only (name, phone, region, public profiles).
  - Title under 70 characters.
  - The masthead letters are generated content, so the h1 reads as one phrase.
  - Gallery buttons are named in the served HTML.
  - robots.txt allows crawling on purpose: a block would hide the page's own noindex.

**Rejected critic suggestions:**
- **Brand icons in cream:** ground rule 4 says the logos stay unmodified.
- **Replacing "Capturing moments that last a lifetime." and "Collecting moments, not things.":** these are the studio's own words (rule 5).
- **A photo of Krishna at work and a line per story:** no studio-credited photo of him exists in the feed, and per-story lines would be invented. Both are TODO(client).

**Performance (phone first scroll was 22–42 fps):**
- **Lazy per-section motion** (`src/lib/motion.ts`). A section lifts out of `content-visibility` and runs its GSAP setup only when it comes within 75% of a screen. Earlier sections always go first, one job per painted frame, and a section nobody scrolls to costs nothing.
- **In-page links lift the sections above their target first** (`prepareJump`), and Lenis corrects once on arrival. iPhone 14 WebKit used to land 129 px short.
- **Stories runway in CSS.** The tail's height is the track's travel, computed from the same card and gap values. It appears only under `.motion-ready` with no reduced-motion preference (the `scrub:` variant), so setup causes no layout shift. Before GSAP, without JS and under reduced motion, the row is a native scroll-snap row.
- **Card widths are capped by viewport height,** so a 664 px tall phone still fits a whole card.
- **Services:** closed panels use `content-visibility: hidden`, and the row heads use `content-visibility: auto`. Paint containment clipped the focus ring, so the ring is inset 5 px.
- **Gallery:** the marquee's loop length is measured on resize, never per frame, and nothing runs while the wall is off screen.
- **`contain-intrinsic-size` re-measured** per section at 390 and 1440 px (content box, padding excluded).
- **Result:** phone 58–60 fps on the jury's first scroll (4× CPU, slow 4G), worst frame 33 ms.

**Bugs found in QA:**
- **Films row trapped the mouse wheel.** With Lenis on, `data-lenis-prevent` plus Lenis's own `overscroll-behavior: contain` meant a vertical wheel over the row moved nothing. It is now `data-lenis-prevent-horizontal`: vertical wheels scroll the page, and sideways swipes still scroll the row. Mouse users get previous and next arrows (fine pointers only).
- **Headless Chrome drops to 30 fps while the film loops play** (viz matches the video's frame rate). This is why the stuck scroll above read as 30 fps on desktop. With the trap fixed, desktop scrolling reads 60 fps.
- **Nav indicator** was always under the first link, because it was measured from the link (whose offsetParent is its own `li`). It is now measured from the `li`.
- **axe test:** it now walks the page before analysing, because deferred sections were not yet laid out (a false target-size result).

**Tools:**
- `npx impeccable detect` at 1440 and 390×844: no findings (`--json` prints `[]`; the plain output prints nothing when clean).
- Playwright (desktop Chrome, Pixel 7, iPhone 14 WebKit): 27 passed, 6 skipped (tests that run on one kind of device only).

## Progress

- [x] Phase 0: discovery and plan (approved)
- [x] Phase 1: tooling
- [x] Phase 2: scaffold
- [x] Phase 3: assets
- [x] Phase 4: design system
- [x] Phase 5: sections
- [x] Phase 6: motion (reviewed in Phase 9)
- [x] Phase 7: mobile pass
- [x] Phase 8: performance
- [ ] Phase 9: QA
- [ ] Phase 10: ship
