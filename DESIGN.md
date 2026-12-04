---
# gstack: design-md-format=spec
name: Stories By Krishna Ghodmare — Darkroom to Daylight
description: Demo homepage for a wedding photography and film studio in Vidarbha, Maharashtra. Opens like a wedding film's title card, then reads like a storybook in nine chapters.
colors:
  ink: "#0B0908"
  ink-2: "#15110F"
  bone: "#F2EBE0"
  sindoor: "#A3201C"
  sindoor-soft: "#D9534A"
  haldi: "#C9A15A"
  smoke: "#9A9187"
  umber: "#6B6158"
  line: "rgba(242,235,224,0.12)"
  # derived tones, one use each (see Colors)
  silk-1: "#7D1714"
  silk-2: "#9C1F1B"
  silk-3: "#B0291F"
  silk-4: "#86191A"
  silk-5: "#6E1412"
  vignette: "rgba(0,0,0,0.55)"
  glass-edge: "rgba(255,255,255,0.1)"
  # process cards, darkroom to daylight: the safelit dark, then the developer's amber
  darkroom: "#1A0F0D"
  safelight: "#1C120E"
  developer: "#21170F"
  # a print's paper before its photograph loads (Behind the lens)
  bone-2: "#E5DCCD"
typography:
  display: "Zodiak Variable (ITF), weights 130–300"
  text: "Satoshi Variable (ITF), 400–500"
  marathi: "Tiro Devanagari Marathi 400 (OFL), no synthetic bold"
rounded:
  photo: 0
  focus: 2px
  input: 14px
  sheet: 28px
  pill: 999px
spacing:
  base: 4px
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  section: "clamp(4rem, 8vw, 8.5rem)"
components: [PillNav, MobileMenu, Preloader, DevelopImage, ChapterHeading, Button, SocialLink, Lightbox, CursorFollower, Magnetic]
---

# DESIGN.md

## Overview

**The one thing to remember:** the studio's own photographs, developed in front of you.

The site borrows two things from the client. Their logo is already a title card (white serif caps on black), and their best frames are low-key bridal portraits in deep reds. So the page opens like a wedding film. A sindoor antarpat with the wordmark on it is lowered (the first look at a Marathi wedding), and the hero photograph develops behind it from red-safelight negative to colour. After that the page reads like a book in five chapters, numbered in Devanagari in the order they appear.

| Section | Job |
|---|---|
| Preloader | First visit only. Title card, then the antarpat drops at 0.45 s and is gone by 0.95 s (CSS, no counter) |
| Hero | Three prints and the "Stories" masthead, in the studio's own overlay style; book a date |
| १ The Promise | One paragraph on what the studio does; words brighten as you read |
| २ Stories | Eight couples from their posts, names set over the photo, each linking to the post |
| ३ What we capture | Eight services; a print follows the cursor (desktop), accordion (phones) |
| ४ Films | Five reels as muted loops; each opens the reel on Instagram; arrows for mouse users |
| ५ Behind the lens | Verified facts about Krishna on a bone "print" section |
| ६ How it works | Four stacked steps, no prices or durations |
| ७ Gallery | Two moving rows of frames, a lightbox, a pause button |
| ८ On Instagram | The eight newest studio-authored posts |
| ९ Your story | Inquiry form that opens WhatsApp; direct contacts |
| Footer | End card: their logo with their line under it, then links |

## Colors

| Token | Hex | Role |
|---|---|---|
| ink | #0B0908 | base background |
| ink-2 | #15110F | raised surfaces, fields, cards |
| bone | #F2EBE0 | text on dark; "print paper" sections |
| sindoor | #A3201C | accent fills, CTA fills, safelight; accent text on bone only |
| sindoor-soft | #D9534A | small accent text on ink (links, errors) |
| haldi | #C9A15A | Devanagari numerals, hairlines, focus ring on ink |
| smoke | #9A9187 | secondary text on ink |
| umber | #6B6158 | secondary text on bone |

**Derived tones** (used in one place each, never as text colours):
- **Antarpat silk:** a 112° sheen of sindoor shades on the preloader cloth, #7D1714 → #9C1F1B → #B0291F → #A3201C → #86191A → #6E1412.
- **Vignette:** black at 55% (`rgb(0 0 0 / 0.55)`) at the edges of dark sections.
- **Glass edge:** white at 10% (`rgb(255 255 255 / 0.1)`), the pill's hairline.
- **Photo tones:** each photo's mean colour × 0.75 paints its box until the image loads (generated, per image).

**Contrast (WCAG 2.x relative luminance):**

| Pair | Ratio | Use |
|---|---|---|
| bone on ink / ink-2 | 16.8 / 15.9 | body |
| smoke on ink / ink-2 | 6.4 / 6.1 | secondary |
| haldi on ink | 8.3 | numerals, small caps |
| sindoor-soft on ink / ink-2 | 5.0 / 4.7 | small accent text |
| ink on bone | 16.8 | body on paper |
| umber on bone | 5.1 | secondary on paper |
| sindoor ↔ bone | 6.4 | CTA label, accent on paper |
| sindoor on ink | 2.6 | **never text** |
| smoke on bone | 2.6 | **never** |
| haldi on bone | 2.0 | **never text**; focus ring on paper is sindoor |

**Why these colours:**
- **Ink and bone** are the darkroom and the print paper.
- **Sindoor** is the safelight and the red of the bridal frames.
- **Haldi** is the zari thread.

None of them comes from a mood board; each maps to the concept or the client's own pictures.

## Typography

| Role | Face | Size | Notes |
|---|---|---|---|
| Masthead | Zodiak 130–160 | `clamp(4.5rem,16vw,18rem)` | line-height 0.82, tracking −0.02/−0.03em |
| Names over photos | Zodiak 140 | 16 container units of the card | stacked, haldi dot between |
| H1 / H2 | Zodiak 220–300 | `clamp(2.5rem,6vw,6rem)` / `clamp(2rem,4vw,4rem)` | |
| Lead | Satoshi 400 | `clamp(1.125rem,1.6vw,1.5rem)` | 1.45 line-height |
| Body | Satoshi 400 | 16 → 17 px | 1.55 line-height, ≤ 65ch |
| Caption | Satoshi 500 | 12 px | uppercase, 0.12em tracking |
| Marathi | Tiro Devanagari Marathi | contextual | `lang="mr"`, `font-synthesis: none` |

**Why Zodiak and Satoshi:**
- **Zodiak** at 150–300 was set beside the studio's own "PRIYA" overlay and was the closest match: light strokes, sharp serifs.
- **Bodoni Moda** matched only the heavier overlays, and Gambetta had less contrast.
- **Both families are by the Indian Type Foundry.**

**Files:** 4 font files, with only the display face preloaded. The Fontshare files are fetched at build time and kept out of git (ITF FFL 2.0).

## Layout

- **Grid:** 12 columns from 1024 px, 4 below; gutters `clamp(1rem,3vw,2.5rem)`; content max 1440 px; sections padded `--spacing-section` (`clamp(4rem,8vw,8.5rem)`).
- **Image width:** each photograph renders at ≤ ~560 CSS px on desktop, because Instagram masters are 1080–1440 px wide (a few are larger).
- **Scroll stages:**
  - The hero is 100svh. On desktop the centre print is the smallest of 34vw, 520 px and 70% of the stage's height (`--print`), so short laptops still show the CTA row. The masthead hangs from that print: the i's dot sits 1 rem below the bride's chin.
  - Stories is held with CSS sticky while a runway scrolls past, and its track scrubs sideways. The runway is sized in CSS to the track's travel.
  - Process cards stack with CSS sticky, each 1.1 rem lower than the last. They run darkroom to daylight: a safelight-red first card, the developer's amber, then a paper print (bone, ink text, sindoor numeral) for Delivery.

## Elevation & Depth

No drop shadows on content. Depth comes from ink ↔ bone scene changes, the photographs themselves, a static grain tile (4–6%, overlay blend on desktop only) and a soft vignette. One glass layer exists: the nav pill, or the menu sheet while it's open, never both.

## Shapes

- **Photographs:** square-cornered, like prints and like their logo tile.
- **Pills:** nav, buttons and social buttons are pills.
- **Other radii:** the menu sheet is 28 px, fields are 14 px.
- **Images in text:** the manifesto's image pill is the one rounded photograph.

## Components

- **PillNav:**
  - Glass pill with links and an active indicator: one highlight layer windowed with clip-path, measured from each link's `li` in `useLayoutEffect`. It follows the pointer or focus, then returns to the chapter in view.
  - Hides on scroll down and returns on scroll up; focusing anything inside it brings it back.
  - On phones, the menu button morphs into a cross (CSS) and the sheet grows out of the pill (clip-path, GSAP).
- **Preloader:** the sindoor antarpat with a zari border, the wordmark and one caption, lowered at 0.45 s (gone by 0.95 s) to reveal the hero. No counter. Pure CSS: it plays before any JavaScript runs. First visit only. Going home from the 404 on a first visit plays it as the way in: the cut lands on the cloth, which lifts off the developing hero.
- **DevelopImage:** the colour photo is always painted. A safelight copy sits on top, and a CSS fade develops it. On capable desktops the OGL shader (lazy) takes over if it is ready before the fade starts.
- **ChapterHeading:** a Devanagari numeral inline with the heading, १–९ in page order (every section is a chapter). There is never a kicker label above a heading.
- **Button:** solid (sindoor), outline (bone hairline) or paper (on bone). On hover a fill rises from the bottom like a print in the developer tray and the label inverts. Transform only; under reduced motion the fill fades in.
- **Text links:** `.link-line` draws a 1 px hairline under the words on hover and keyboard focus, so a link answers with more than a colour shift.
- **Films row:** a native scroll-snap row. Swipe or trackpad scrolls it; fine pointers also get previous and next arrows, disabled at the ends.
- **SocialLink:** the original thesvg logo as an `<img>` in a 44 px glass button.
- **Lightbox:** native `<dialog>` with a focus trap, Esc, arrows and swipe.

## Do's and Don'ts

**Do:**
- Use only studio-authored or studio-credited photographs.
- Say what is verified.
- Keep TODO(client) items out of the UI.
- Quote their own lines verbatim.
- Keep a pause control for anything that moves on its own.

**Don't:**
- Invent counts, years, prices, reviews or awards.
- Show AI images of people, or present AI images as the studio's work.
- Recolour brand logos.
- Use em dashes in visible copy.
- Put a kicker above a heading.
- Animate layout properties.
- Run a second scroll or rAF loop outside the GSAP ticker.

## Motion

- **Engines:**
  - **CSS** plays the whole intro from the first paint: cloth, title characters, side prints, fades and the develop. Every delay is keyed to `--intro`: 0.7 s on a first visit, 0.15 s on return visits or after a skip; the side prints follow the develop by 0.1 s, and everything has settled 1.8 s after the first paint (1.25 s on return). CSS also handles hovers, press states, the menu icon and the nav indicator.
  - **GSAP** (core and ScrollTrigger only) owns every scroll-linked effect, the menu sheet, the marquee and the phone print cycle.
    - No SplitText: the manifesto's words are split on the server.
    - No CustomEase: `src/lib/ease.ts` solves the CSS curves.
    - It loads on the first sign of a person (pointer, touch, wheel, key or scroll) or 6 s after load once idle. `html.motion-ready` marks the moment.
    - Each section sets up only when it comes within 75% of a screen, after every section above it, one job per painted frame (`useMotion` in `src/lib/motion.ts`).
  - **Lenis** (`autoRaf:false`) loads with GSAP and is driven by `gsap.ticker`.
  - **OGL** is a lazy chunk for the develop shader, on capable desktops only (≥ 1024 px, fine pointer, ≥ 4 cores, no Save-Data).
- **Easing:**
  - out-expo `0.16,1,0.3,1`: reveals, hero, nav
  - out-quint `0.22,1,0.36,1`: UI and hover prints
  - in-out-quart `0.76,0,0.24,1`: preloader exit, crossfades
  - drawer `0.32,0.72,0,1`: menu sheet
  - `none`: scrub and marquee
- **Durations:** micro 0.2–0.35 s; UI 0.45–0.6 s; reveals 0.9–1.2 s; hero 1.4–1.8 s. Exits run 1.5× faster.
- **Staggers:** chars 0.03, items 0.06, cards 0.12, distributed with `power2.out` so the gaps shrink.

**Desktop and mobile, piece by piece:**

| Piece | Desktop (≥ 1024 px, motion OK) | Touch (< 1024 px, motion OK) | Reduced motion |
|---|---|---|---|
| Preloader | antarpat drops at 0.45 s (0.5 s); first visit only | same | none |
| Hero | develop 1.05 s; "Stories" chars rise in front of the prints; side prints clip in; mouse parallax ≤ 12 px; scroll parallax | develop on frame 1; every 5 s the next print wipes up over the last (clip-path, 1.2 s), paused offscreen; scroll parallax | colour photo, everything visible |
| Manifesto | words 0.4 → 1 opacity, scrubbed (0.4 keeps 3.3:1) | same | full opacity |
| Stories | sticky section on a CSS runway, scrub 1, inner parallax; each print develops from its negative as it slides in past the track's right edge, so every card wholly on screen is a print (a feathered wipe, never a crossfade) | same, scrub 0.6, 80vw cards | native snap row |
| Services | follow print (quickTo 0.6 s), wipe by direction, arrives as its negative and develops (1.5 s), tilt ≤ 6°, rows dim | accordion `0fr → 1fr` | accordion, no transition theatre |
| Films | loops play ≥ 50% in view, hover 1.02, "Play" cursor, arrows | loops in view, snap row | posters only |
| Behind the lens | clip-path reveal + inner scale 1.15 → 1 | same | static |
| Process | sticky stack, each card 1.1 rem lower, covered card → 0.94 + dim; tones run safelight → amber → paper | same | stacked, static |
| Gallery | two rows on the ticker, skew ±8° from Lenis velocity, pause button | 26vh rows, skew ±4° | static grid |
| Cursor and magnetic | fine pointer only | none | none |
| Menu | n/a | clip-path sheet 0.6 s, links stagger 0.05 s, close at 1.5× | instant open |

## Loading

What reaches the screen first, and what waits:

- **First paint:** server HTML, the stylesheet, Zodiak upright and Satoshi. The hero print is the LCP image (`fetchPriority="high"`).
- **Photos:** each one paints a flat tone (its mean colour × 0.4, from the image pipeline) until it loads, so a loading frame reads as shadow. No blur placeholders.
- **After the first contentful frame** (`html.fonts-late`): Tiro Devanagari Marathi and Zodiak italic. Until then the Marathi lines and the byline use metric-matched stand-ins, hidden by the preloader on first visits.
- **Below the fold:** sections use `content-visibility: auto` with measured `contain-intrinsic-size`. Each one lifts (renders normally) when you scroll near it, earlier sections first, so ScrollTrigger always measures the real layout. In-page links lift everything above their target before the jump.
- **On interaction:** GSAP, Lenis, the cursor ring (fine-pointer desktops), the phone cycle's extra prints and the menu's logos.
- **Budget:** first-load JS ≤ 180 KB gzip, measured with `node scripts/measure-js.mjs` (JS referenced by the HTML, plus anything fetched by load + 2 s).

## Responsive Behavior

- **Breakpoints:** menu below 768 px; three-print hero from 1024 px.
- **Sizing:** `100svh` hero, its centre print and story card widths also capped by viewport height so they fit short screens.
- **Touch:** 44 px tap targets; 16 px inputs; safe-area insets on the pill and the footer.
- **Width:** no horizontal overflow from 320 px.

## Decisions Log (brand waivers for detectors and skills)

| Rule that fires | Waiver and reason |
|---|---|
| impeccable / gstack: display capped at 6rem | The masthead and names are their signature overlay style (magazine-cover names over photos) |
| impeccable `cream-palette`, frontend-design "cream + serif + warm accent" | Bone is the print paper of the darkroom concept; it appears in two sections, not as the page ground |
| impeccable `italic-serif-display` | One italic only: "by Krishna Ghodmare" |
| impeccable `marquee` | The gallery wall is a brief requirement; it pauses on hover, offscreen and by button, and is static under reduced motion |
| `numbered-section-labels` | Devanagari numerals count the nine chapters in page order, the page's one numbering system |
| scroll-craft / genjutsu: scroll cue | Not used |

More decisions, with dates: see DECISIONS.md.
