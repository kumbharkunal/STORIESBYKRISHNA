# Stories By Krishna Ghodmare (localhost:3100): jury score, round 2
Estimate, not affiliated with Awwwards. Independent critic (a new subagent, evidence only), from 2 pages (home, 404) on 4 Dec 2026.

**The idea, as the critic read it:** a dark editorial one-pager where each couple is a titled story, wrapped in local wedding cues (gold Devanagari numbers, the Marathi seven-vows couplet, paithani silk) and a darkroom idea (red safelight curtain, a hero that develops from a negative, a 404 that "never developed"). The idea shows in the intro, the hero and the 404, not in the middle of the page.
**Critic overall: 7.0** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale)
**Jury estimate: about 8.1** (critic + 1.1, the offset measured on two recent Sites of the Day)
**Band, from the estimate:** Site of the Day range (7.2 and up)

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 7 | For: d-01 staggered portraits with the serif "Stories"; couple names as title cards with a Devanagari counter (d-02, d-03); gold numerals on every section; one cream section breaks the dark rhythm (r-02, m-04); footer wordmark on silk (d-07); a designed 404; gold focus rings. Against: the centre portrait hides "tori" at 1440 (d-01); the incoming rail card has a yellow-olive cast (d-02, d-03); two Instagram tiles bring their own display lettering (d-06, m-06); the nav pill turns muddy over cream (r-02) |
| Usability (30%) | 7 | For: pill nav with an active section and a fixed "Book a date" (d-04); recomposed phone hero (m-01); mobile LCP 1040 ms, CLS 0.002, FPS 60 / 56; reduced motion readable (r-01, r-02); pause buttons; four ways back from the 404. Against: the first screen settles at 5280 / 5543 ms; nav links over cream at 2.6:1 (r-02); the hero word is unreadable at 1440 |
| Creativity (20%) | 7 | For: the couplet, paithani silk, Devanagari numbers, the develop (d-00, d-90-a), the darkroom 404. Against: the body is familiar patterns (pinned rail, hover-image list, stacking cards, Instagram grid) that the darkroom idea never reaches |
| Content (10%) | 7 | For: real couples with event, town and month (d-02); honest framing of the Instagram source; film titles with couple and date; service lines that name the rituals; direct contacts (d-07). Against: two lines read as stock (d-01, d-07); no numbers in "How it works" (m-05); stories are names, places and months only; About uses a labelled AI still life; burned-in captions on two Instagram tiles (m-06) |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 8 | audit-2: 0 FAIL; a title per page; one h1 per page. Only one page crawled, so nothing above 8 is shown |
| Animations/Transitions | 7 | noHoverChange and colorOnly empty; the services row (h-02) shifts, tilts a photo in and shows a cursor badge; the develop (d-90-a to c); nothing moves under reduced motion. Misses: no continuous page transition; the red CTA only darkens (h-05); a 5.3 s intro |
| Accessibility | 7 | axe empty, skip link first, every focus stop visible, nothing hidden or moving under reduced motion, pause buttons. Minus one for contrast: nav 2.6:1 over cream (r-02), dimmed step-card text 3.3:1 (m-05) and 4.2:1 (d-05) |
| WPO | 6 | LCP 1040 ms, CLS 0.002, JS 217 KB gz. Page ~6913 KB by the audit's count, 6529 KB of it images; first screen settles at 5.3 to 5.5 s against a 2.6 s budget |
| Responsive | 8 | No overflow, no small targets at 390; phone hero, services accordion, films carousel and two-column grid recomposed. Cost: 125 to 150 px of black around the pinned phone rail (m-02, m-03) |
| Markup/Meta-data | 8 | audit: 0 FAIL; descriptive accessible names ("Book a date (WhatsApp, opens in a new tab)") |

## Change from round 1
| Area | Round 1 | Round 2 |
|---|---|---|
| Design | 6.5 | 7 |
| Usability | 6.5 | 7 |
| Creativity | 7 | 7 |
| Content | 7 | 7 |
| Critic overall | 6.65 | 7.0 |
| Jury estimate | about 7.8 | about 8.1 |
| Semantics/SEO | 5 | 8 |
| Animations/Transitions | 5 | 7 |
| Accessibility | 7.5 | 7 |
| WPO | 5.5 | 6 |
| Responsive | 7.5 | 8 |
| Markup/Meta-data | 5.5 | 8 |

## Fixes, most score first (critic's list, condensed), with what was done before round 3
1. [Design, Usability] d-01: the centre portrait hides "tori". **Done:** the word sits in front of all three prints and hangs from the centre print, so the i's dot falls just below the bride's chin at every desktop size.
2. [Design, Creativity] d-02, d-03: the incoming rail card looks like a faded olive print. **Done:** the safelight copy now wipes off each card from the left as it crosses 90% of the screen (92% on touch), behind a feathered edge. Transforms only, no crossfade.
3. [Design, Usability, Animations] h-05: the red buttons only darken, and the cursor dot sits on the label. **Done:** a bone fill rises with a sindoor label, like the outline buttons; the cursor dot hides over every control.
4. [Usability, WPO] settled 5280 / 5543 ms. **Done:** the cloth drops at 0.6 s and the intro is settled 1.95 s after first paint (1.25 s on return visits, no cloth).
5. [Accessibility, Usability] r-02, m-05, d-05: nav 2.6:1 over cream; dimmed card text. **Done:** the glass is 78% ink (5.5:1); covered cards dim to 0.35, so their body text stays at 5.2:1.
6. [Design] the wordmark reads "STORIESBY". **Kept:** it is the studio's own logo, set the way their profile picture sets it. The "STORIES BY" the critic saw in d-00 is the preloader caption, not the logo.
7. [Design, Content] d-06, m-06: "Soulmate" and "PRIYA" tiles. **Done:** the PRIYA tile is now a clean frame of the same post (frame 4). The Soulmate tile was already cropped clean; the critic saw a stale image-optimizer cache entry, since cleared.
8. [Content] stock taglines, delivery numbers, a sentence per couple. **Not done:** both lines are the studio's own (brief rule 5); delivery windows, photo counts and film lengths are unverified (TODO(client), brief rule 1); a sentence per couple would be invented.
9. [Content] r-02: the AI still life in About. **Not done:** the brief specifies it until the client sends a photo of Krishna at work (TODO(client)).
10. [WPO] ~6913 KB. **Not changed:** images are already AVIF/WebP at their displayed widths and lazy below the hero; the audit counts the largest JPEG candidate of each srcset, not what a browser downloads.
11. [Animations, Creativity] a continuous 404-to-home transition. **Skipped:** the 404 is rarely seen; the home intro already skips the cloth on a return visit.
12. [Responsive, Usability] unpin the phone rail. **Kept:** the brief specifies the pinned rail, and Responsive is already 8.
13. [Accessibility] the 404 focus ring is rectangular on pills; story links read as "Ganesh · and Shruti १ WEDDING · RAJURA ·". **Done:** the ring follows each control's radius; story links read "Ganesh and Shruti, Wedding, Rajura, April 2026" (separators are generated content, commas are screen-reader only). The `hover.covered` entry on "Open photo: Ganesh and Shruti, foreheads" was checked: no gallery button is covered at any marquee position. The script tests the point without checking x, and that marquee tile sat off screen to the right.

## Measured
- Mobile (4x CPU, slow 4G): LCP 1040 ms, CLS 0.002; settled 5543 ms; desktop settled 5280 ms (cold browser, first paint about 1.7 s of that).
- FPS: desktop 60 (worst frame 33 ms), mobile 56 (worst 50 ms).
- axe serious and critical 0; no overflow; small targets 0; reduced motion: nothing hidden, nothing moving.
- Hover: noHoverChange 0, colorOnly 0; idle motion none.
- Audit: 0 FAIL, 1 WARN (page weight ~6913 KB: html 32, JS 217 gz, CSS 13 gz, fonts 122, images 6529 as full-size JPEG candidates).
- 404: settled 2654 ms, LCP 624 ms, CLS 0.011, FPS 61 / 60.

Not scored: anything stills can't show (how the cloth and the develop feel in motion, how long the cloth blocks input, the cursor's behaviour).
