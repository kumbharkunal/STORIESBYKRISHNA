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
- **Intro once, shorter, no counter.** The cloth drops at 0.95 s (`--intro` 1.3 s on a first visit, 0.15 s after). The 000 → 100 counter is gone; the caption is centred. The 404 marked the visit as seen, so going home from it skipped the curtain (reversed in round 4: the curtain is now the way in from the 404).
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
- **Film loops wait 0.6 s in view before they play,** so scrolling past the row never starts two video decoders mid-scroll.
- **Services controls are named by hidden text,** not `aria-labelledby`. Browsers named them either way (axe passed), but the jury's static audit only counts text, `aria-label` or alt, and reported 16 unnamed controls. Each name starts with the row title the control covers.
- **Image widths stop at 1280 px.** Every photo renders at 560 CSS px or less, so only the dim full-bleed backgrounds and the lightbox asked for more. The fixed-size Services print and manifesto pill use 1x/2x srcsets.
- **Title is 67 characters:** "photos and films" replaces "photography & films", which the HTML escapes to 74 characters.
- **Nav indicator** was always under the first link, because it was measured from the link (whose offsetParent is its own `li`). It is now measured from the `li`.
- **axe test:** it now walks the page before analysing, because deferred sections were not yet laid out (a false target-size result).

**Jury round 2** (critic 7.0, estimate about 8.1; card in docs/qa/jury-round-2.md) and what changed because of it:
- **Hero word in front of the prints.** At 1440 the centre print hid "tori". The masthead now sits over all three prints and hangs from the centre print, so the i's dot lands 1 rem below the bride's chin at every desktop size.
- **Hero fits short laptops.** The stage kept a 640 px minimum, so at 1366×768 and 1280×720 the hero ran to 851 px and the CTA row started at 759 px, a sliver at the fold. The centre print's width is now also capped by the stage's height (`--print` in globals.css: 70% of 100svh less 13.2 rem, never under 30 rem of stage). Container query units would say this directly, but `cqh` read 0 in Chrome for this flex-sized stage.
- **The develop reaches the middle of the page.** The rail's olive crossfade is gone. Each card's safelight copy wipes off from the left as the card crosses 90% of the screen (92% on touch), behind a feathered 12% edge. Transforms only (a window and its counter-move), so no paint per frame.
- **Solid buttons** answer hover like the others: a bone fill rises and the label turns sindoor. The cursor dot hides over every control.
- **Intro:** the cloth drops at 0.6 s (`--intro` 0.85 s), and the hero settles 1.95 s after first paint (1.25 s on a return visit). Before, the cloth dropped at 0.95 s.
- **Contrast:** the glass pill is 78% ink, so its links are 5.5:1 over the cream About section (55% gave 2.6:1). Covered process cards dim to 0.35, so their body text stays at 5.2:1.
- **Focus ring** follows each control's radius. A global `border-radius: 2px` on `:focus-visible`, outside any layer, beat `rounded-full`.
- **Story links** read as "Ganesh and Shruti, Wedding, Rajura, April 2026". The dots and the Devanagari numeral are generated content, and the commas are screen-reader text.
- **Instagram tile 6** is frame 4 of the same post, because frame 1 carries the burned-in PRIYA title. The critic also saw "Soulmate" on tile 4, which was already cropped clean. The image optimizer's cache is keyed by URL and width, not file content, and it serves the stale copy once while it revalidates. The cache is now cleared after any image change.

**Rejected round-2 suggestions:**
- **"STORIESBY" wordmark:** it is the studio's logo, set as their profile picture sets it. The "STORIES BY" the critic compared it with is the preloader caption.
- **Taglines, delivery windows, photo counts, film lengths, a sentence per couple, a photo of Krishna:** rules 1 and 5 (TODO(client)).
- **Unpinning the phone rail:** the brief specifies the pinned rail, and Responsive scored 8.
- **A continuous 404-to-home transition:** the 404 is rarely seen, and home skips the cloth after it.
- **Page weight:** the audit counts each srcset's largest JPEG candidate. Browsers download AVIF or WebP at the rendered width.
- **`hover.covered` on a gallery button:** checked at 12 marquee positions, and nothing covers any button. The script tests a point without checking x, and that tile was off screen to the right.

**Bug found after round 2: the first menu jump overshot.**
- **Phone:** the first tap on the menu loads Lenis. Lenis was created unstopped while the menu held the page, so its anchor handler raced the menu's own scroll (−360 px on "Films"). `scroll.ts` now remembers the lock and stops a Lenis created under it.
- **Desktop and phone:** the Services row placeholders were 188 / 204 px against 109–172 px real (`contain-intrinsic-size` sizes the content box; padding comes on top), so a first jump past Services landed 515–566 px short. The placeholders are now 5.75 rem / 3.75 rem, and `prepareJump` renders every row above the target first (`data-passed`).
- **Tests:** two Playwright tests cover it. The phone test fails on the old build, because it checks that the page stays put while the menu closes.

**Chrome walkthrough** (production build):
- **Desktop at 1440×900, 1280×800, 1366×768, 1280×720, 1536×864, 1920×1080 and 1024×768:**
  - the hero fits one screen with the CTA row in view;
  - the masthead's i-dot clears the chin;
  - rail wipe, glass pill, button fills and focus rings all check out.
- **Phone at 390×844:**
  - the menu opens and closes, focus returns, and `inert` is released;
  - chapter jumps land on their section;
  - the Services accordion opens with "Ask about this" (prefilled WhatsApp link);
  - About, Process, Gallery, Contact and the footer render as designed.
- **Console:** no messages.

**Jury round 3** (critic 7.0, estimate about 8.1; card in docs/qa/jury-round-3.md) and what changed because of it:
- **Every story card on screen is a print.** The develop line was 90% of the screen, so the last card ended the scrub with its right fifth still negative (d-03). The line is now the track's own right edge (the screen less the gutter): a card develops as it slides in, and the last one is a print when the scrub ends. The feathered edge is a fifth of the card (was 12%).
- **Side prints load at once.** They were lazy, so on a cold cache they clipped in as flat tone boxes (d-90-b). They now come from a `<picture>` whose source only matches from 1024 px (next/image art direction, `getImageProps`), loaded eagerly. Phones request neither print. They clip in 0.1 s after the centre print starts developing (was 0.2 s).
- **Shorter cloth.** It drops at 0.45 s and is gone by 0.95 s (was 0.6 to 1.2 s); `--intro` is 0.7 s, and the hero settles 1.8 s after first paint.
- **Numbering hierarchy.** Service numbers are small grey text, and service titles stay under the chapter headings' size (3.1vw against 4vw). "८ Films & reels" no longer reads like the next chapter. The phone story caption hangs beside its numeral.
- **Darkroom to daylight in the process cards.** The four steps run from a safelight-red first card through the developer's amber to a paper print for "Delivery" (bone, ink text, sindoor numeral). This answers "the idea never reaches the middle of the page" in a way a still frame shows.
- **Instagram and gallery crops.** The frame with the burned-in STORIESBYKRISHNA.IN watermark is cropped above it, in the grid and in the gallery. The frame with a baked-in 13 px border is cropped inside it.
- **No 8 px seam.** Headless capture hides the scrollbar, but `scrollbar-gutter: stable` still reserved its 8 px, so every band stopped short of the right edge. The gutter is now held only while the menu locks scrolling, and only where a classic scrollbar takes width (PillNav).
- **404:** the pill is sized to its two controls; "४०४" is a haldi numeral up to 4.5 rem.
- **Hero eyebrow** breaks after "films": "Maharashtra, India" has its own line.

**Rejected round-3 suggestions:**
- **A story page per couple, a timed develop on the grid, rewritten taglines, a photo of Krishna:** inner pages are out of scope (next steps). A still taken mid-develop is what the critic objected to on the rail. The rest falls under rules 1 and 5 (TODO(client)).
- **Settle time:** in the shoot's freshly started browser the first paint takes about 1.7 s, while a second context paints in 0.1 s. The phone figure is the script's floor (load + 1.8 s). The intro was shortened anyway (above).
- **`hover.covered`:** "Previous films" is disabled at the start of the row (no pointer events), so the point lands on the row behind it. The gallery entry is the off-screen tile again.

**Jury round 4** (critic 7.15, estimate about 8.3; card in docs/qa/jury-round-4.md) and what changed because of it:
- **The develop reaches the middle of the page.** The services hover photo arrives as its safelight negative and develops under the pointer (a 1.5 s crossfade of its static safelight copy, like the hero's CSS develop; 1.1 s read only as a faint warm cast). The cursor label is one solid safelight-red disc everywhere, instead of a grey disc over photos and a bare ring over the rows.
- **The 404 hands over to the antarpat.** The 404 no longer marks the visit as seen, so going home from it on a first visit cuts to the cloth, which lifts off the developing hero (round 1 had skipped the curtain there; the critic read the cut to a half-built page as a hard edit). Its nav is the home pill item for item, with the chapter links pointing home. That also fixed a "Services" hover pill at the top: the centred 404 wordmark had sat where "Services" sits on home.
- **No service numbers.** Round 3 read them as chapter numbers and round 4 as too small; the Devanagari numerals now belong to the chapters alone.
- **Film cards read like story cards:** the couple, the studio's caption line in italic, then ceremony, place and month. Places are the reels' own location tags (Rajura, Samrat Celebration, Ghugus); a town is never inferred from a venue.
- **Spacing:** gaps between chapters on the same background are about halved (services to films, gallery to Instagram); the long pauses stay where the background changes. Process descriptions share one column line.
- **Smaller fixes:** a deeper scrim under couple names (light photos measured 3.5 to 4.3:1). The cursor label is re-read after a scroll, so it no longer lingers over content that moved under a still pointer.
- **Kept:** the wordmark (the studio's logo); the hero line (their bio, rule 5); no invented story text (rule 1); the About still life until a photo of Krishna arrives (TODO(client)).

**Jury round 5** (critic 7.0, estimate about 8.1; card in docs/qa/jury-round-5.md). Its list went into the gstack design review below (process ramp, focus ring shape, couplet size, apostrophe, name shadow).

**Why the jury loop stops at round 5.** The brief asked for 8 or more in every category. Five rounds of independent critics settled at 7 in each (overall 6.65, 7.0, 7.0, 7.15, 7.0; the jury estimate is about 8.1 to 8.3).
- **Content cannot reach 8 under the brief's own rules.** Every round asked for things rule 1 forbids inventing: story text per couple, delivery numbers, testimonials. Rule 5 keeps the studio's own lines, which the critics called stock. The About still life stays until a photo of Krishna arrives.
- **The critics now contradict each other.** Item numbers in Services were too similar to the chapter numbers (round 3), then too small (round 4). The curtain from the 404 was asked for (round 4), then counted against Usability (round 5) while lifting Animations to 8.
- **What remains is outside the demo's scope or measurement:**
  - story pages and an on-site film player (next steps);
  - the studio's wordmark;
  - the shoot's cold-browser first paint and its phone settle floor (load + 1.8 s).
- **The developer areas did reach 8:** Semantics/SEO, Animations, Accessibility, Responsive and Markup are all 8; WPO is 7, on the audit's JPEG-candidate count.

**gstack `/design-review --quick`** (report: docs/qa/gstack-design-review.md):
- **Setup:** DESIGN.md is spec-format, so its tokens are normative. impeccable's detector scanned the rendered DOM: 19 `cramped-padding` hits, all false positives (photos filling frames, `clamp()` padding a static scan can't read), and 0 slop.
- **Outside voices unavailable:** Codex isn't installed, and the Claude design subagent stopped at the account's usage limit.
- **10 findings, 10 fixed,** one commit each, re-tested in the browser:
  - "Skip to content" now targets `<main>` (it skipped the h1 and booking links). In-page jumps move focus, because Lenis's anchors had left keyboard focus in the header.
  - Process step titles sit under the chapter heading's size.
  - Process tones and the paper shade are tokens.
  - Film captions draw their dots and speak commas.
  - Film labels are solid, so glass stays on the pill nav.
  - Curly apostrophe; one process ramp; pill focus rings; the couplet at 21.6 px (the hero still clears its CTA row by 29 to 34 px on short laptops); a firmer name shadow.
- **Scores:** design B+ → A-, AI slop A → A.
- **Deferred until the studio supplies facts:** answers to visitors' objections (price, availability, travel, delivery time), reviews as proof, and any risk reversal it really offers.
- **Not used any more:** the AI ritual flat lay (it washed the process ramp). It stays in assets-src and IMAGE_PROMPTS.md for later pages.

**Accessibility pass (WCAG 2.2 AA; accessibility-engineering skill).** axe was already clean, so this covered what it can't check: a keyboard walk of all 84 stops, the menu and lightbox, the form, forced colours, text spacing, and 320 / 640 px zoom. Found and fixed:
- **Focus off screen (2.4.7, 2.4.11):**
  - Story cards 13–17 and gallery photos took focus off screen. A focused story card now moves the scrub to where it is on screen.
  - A focused gallery photo holds the wall and slides its row into view. The row is `overflow-clip`, because a hidden box can still be scrolled by focus.
  - A focused film comes to its snap position: mandatory snapping had pulled the row back after the browser's own scroll.
  - Controls carry `scroll-margin-block: 5rem 1.5rem`, so focus never lands under the pill or on the bottom edge. As `scroll-padding` on html this also moved every Lenis section jump 5 rem low, and the anchor tests caught it.
- **Form:**
  - Field borders were 1.4:1 and are now 3.3:1 (1.4.11).
  - The date field had no ring when reached with Shift+Tab: Chrome focuses its inner parts, so neither `:focus` nor `:focus-visible` matched. The ring now keys on `:focus-within`.
  - Errors sit outside the labels, so they aren't read twice, and the asterisk is hidden from screen readers (`required` says it).
- **Forced colours:**
  - The bone wordmark and icons vanished on a light canvas; SVGs now inherit the system colour.
  - Solid buttons and the menu's "Book a date" get a border there. The menu lines use ButtonText.
  - The glass becomes the opaque Canvas, because its alpha let the page show through the menu sheet.
  - The Threads logo switches to its light variant on a light theme.
- **Moving content (2.2.2):** the phone hero's 5 s print cycle has a pause button.
- **Menu:** focus moves to the first link at 0.2 s (it waited for the whole 1.1 s timeline). `aria-modal` is gone: it hid the close button, which lives in the pill outside the sheet, and `inert` on main and the footer already does the job.
- **Toggle buttons:** the films and gallery pause buttons lost `aria-pressed`, since their labels already change between Pause and Play.
- **Checked and fine:**
  - The lightbox steps with the arrows, closes on Escape and returns focus. Tab past its last control leaves for the browser's own UI, as a native modal dialog does.
  - The menu trap and Escape work.
  - No overflow at 320 or 640 px wide (400% and 200% zoom).
  - Text-spacing flags are hidden layers (hover fills, the developed safelight window), not clipped text.
- **Not done:**
  - `@axe-core/cli` and `pa11y` were not installed (rule 7, and disk space); the installed `@axe-core/playwright` covers axe.
  - No real screen reader (NVDA or VoiceOver) was available, so screen-reader behaviour is untested, not verified.

**Tools:**
- `npx impeccable detect` at 1440 and 390×844: no findings (`--json` prints `[]`; the plain output prints nothing when clean).
- Playwright (desktop Chrome, Pixel 7, iPhone 14 WebKit): 30 passed, 9 skipped (tests that run on one kind of device only).
- Awwwards MCP `get_motion_dna` and `analyze_scroll_map`: docs/qa/motion-census.md. They found no triggers until `src/lib/gsap.ts` put `gsap` and `ScrollTrigger` on `window`, as GSAP's script build does.
- Lighthouse 13.6 on the final local build (docs/qa/lh-mobile-final, lh-desktop-final):
  - **Mobile:** Performance 92, Accessibility 100, Best Practices 100. LCP 3.3 s simulated (see Phase 8), FCP 1.1 s, TBT 30 ms, CLS 0.019.
  - **Desktop:** Performance 99, Accessibility 100, Best Practices 100. LCP 0.9 s, TBT 60 ms, CLS 0.008.
  - **SEO 69 on both:** the only failing audit is `is-crawlable`, the required `noindex`.
- gstack `/qa --quick` on the production build (report in docs/qa/gstack-qa/). It used gstack's headless browser, since Aside is macOS-only.
  - Health 100, provisional: Quick coverage, scored on Console, Links, Visual, Functional, UX and Content.
  - 0 issues, so no fixes.
  - The evidence tool's verdict is "inconclusive", because a browser-only run records no functional evidence rows.
  - Its deadline guard ends the browse daemon its first command starts, so the daemon was started once outside the guard.
  - gstack offered an upgrade (1.103.1.0 to 1.107.0.0). It was snoozed, not installed (rule 7).
- Before and after contact sheets (jury round 1 against the latest round): docs/qa/phase9-before-desktop.jpg, phase9-after-desktop.jpg, phase9-before-mobile.jpg and phase9-after-mobile.jpg.

## Phase 10 (ship)

- **`.vercelignore`** keeps the brief, the original photos, the jury evidence, test output and the font files out of `vercel deploy` uploads. Git-connected builds only see committed files, and the build fetches the ITF fonts itself.
- **Commit and push:** `feat: storiesbykrishna demo homepage` (6172d68), then `git push -u origin main` into the empty public repo. No sign-in was needed.
- **Vercel project:** `vercel project inspect` found nothing, so `vercel project create storiesbykrishna`, then `vercel link`.
  - A project created bare gets the "Other" preset, which served `public/` and answered 404 at `/`.
  - `vercel.json` now declares `"framework": "nextjs"` (68da892), and the redeploy answers 200 at https://storiesbykrishna.vercel.app.
- **`vercel link` wrote `.env.local`** (a Vercel OIDC token). It is ignored by git. The duplicate `.gitignore` lines it appended were reverted.
- **`vercel git connect` failed:** the Vercel GitHub app has no access to `kumbharkunal/STORIESBYKRISHNA`. Only the owner can install or authorize it. Until then pushes don't deploy, so "a push to main redeploys" is unconfirmed.
- **Live checks:**
  - `noindex, nofollow` in the page.
  - The designed 404, with a 404 status.
  - robots.txt allows crawling, so crawlers can see the noindex.
  - The three ITF fonts are served: the build fetched them from Fontshare.
  - Images come back as AVIF from the optimizer.
- **Chrome** (desktop at 1280 and the narrowest phone window Chrome allows):
  - The hero, the smooth scroll and the word reveal work, and the menu opens.
  - The console logged nothing on any reload.
  - One edge: loading at phone width, then widening the window, shows a side print as its tone until the desktop source arrives. A fresh desktop load shows all three.
- **Live Lighthouse** (docs/qa/lh-live-*):
  - **Mobile, three runs:** Performance 85, 97, 97. The first had TBT 440 ms; the others 70 ms and 20 ms. LCP 2.4 to 2.6 s simulated, CLS 0.019. Accessibility 100, Best Practices 100.
  - **Desktop:** Performance 99, Accessibility 100, Best Practices 100, LCP 0.6 s, TBT 0 ms, CLS 0.003.
  - **SEO 69 on both:** `is-crawlable`, the required noindex.
- **Vercel CLI** is 68.0.0; 68.6.0 is available and was not installed (rule 7).
- **Reported after launch: vertical swipes on the films row didn't scroll the page on a phone.**
  - Cause: lenis.css gives `[data-lenis-prevent-horizontal]` `overscroll-behavior: contain` on both axes. The films row scrolls sideways, so its `overflow-y` computes to `auto`, and the row became a vertical scroll boundary. WebKit (iOS) stops a vertical swipe there.
  - Fix: vertical overscroll is no longer contained (`overscroll-behavior-y: auto`), and the row's `overflow-y` is hidden, so it can't take a vertical gesture at all.
  - Evidence: Chrome's emulation doesn't reproduce it, because Chrome chains past an axis that can't scroll. In WebKit the row's `overflow-y` reads `hidden` after the fix. Still to confirm on a real iPhone.
- **Reported after launch: images slow to load.**
  - Cause: on a fresh deploy every photo size is encoded on its first request. An AVIF took about 1.2 s cold against about 0.4 s from cache.
  - Fix: `npm run warm:images` (scripts/warm-images.mjs) asks for all 900 variants (50 photos × 9 widths × AVIF and WebP) after a deploy. Vercel keeps optimized images per source image across deployments.
  - After warming: 900 of 900 cached.
- **Reported after launch: the stories rail didn't scroll smoothly (short of 120 fps).**
  - Measured: a Chrome trace of a steady wheel scroll through the rail on desktop.
  - Cause: nothing the rail moves had its own compositor layer. Every frame re-rasterised the cards (photos, the safelight filter and mask, the names' blurred shadows): 17.6 s of raster work across threads during a 6 s scroll. The "१ / ८" counter also rewrote its text on every scroll update, forcing a layout.
  - Fix: `will-change: transform` on the held section, the track and the progress bar, and on the moving parts of the cards on or near the screen (`data-near`). Only near cards are promoted, which keeps GPU memory small on phones, and off-screen cards aren't updated.
  - Fix: the counter changes only with the card number. The eight photos load and decode when the rail sets up, not mid-swipe. The cursor label's hit test waits until scrolling stops.
  - Result: raster 2.5 s (−86%), repaints −33%, layouts −71%, main thread 2.4 → 2.0 ms a frame.
  - Tried and dropped: promoting the sticky Process panels changed nothing.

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
- [x] Phase 9: QA
- [x] Phase 10: ship (live; Git auto-deploy waits on the Vercel GitHub app)
