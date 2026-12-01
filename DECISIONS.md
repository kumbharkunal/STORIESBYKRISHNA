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

## Progress

- [x] Phase 0: discovery and plan (approved)
- [x] Phase 1: tooling
- [x] Phase 2: scaffold
- [ ] Phase 3: assets
- [ ] Phase 4: design system
- [ ] Phase 5: sections
- [ ] Phase 6: motion
- [ ] Phase 7: mobile pass
- [ ] Phase 8: performance
- [ ] Phase 9: QA
- [ ] Phase 10: ship
