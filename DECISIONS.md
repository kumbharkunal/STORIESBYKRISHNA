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

## Progress

- [x] Phase 0: discovery and plan (approved)
- [x] Phase 1: tooling
- [x] Phase 2: scaffold
- [x] Phase 3: assets
- [x] Phase 4: design system
- [~] Phase 5: sections (all built; polishing in Phases 7–9)
- [~] Phase 6: motion (built; review pass pending)
- [ ] Phase 7: mobile pass
- [ ] Phase 8: performance
- [ ] Phase 9: QA
- [ ] Phase 10: ship
