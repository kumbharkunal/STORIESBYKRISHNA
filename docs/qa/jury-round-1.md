# Stories By Krishna Ghodmare (localhost:3100): jury score, round 1
Estimate, not affiliated with Awwwards. Independent critic (fresh subagent, evidence only), from 2 pages (home, 404) on 3 Dec 2026.

**The idea, as the critic read it:** a dark, photo-led portfolio for a Maharashtra wedding photographer: each couple is a named "story", dressed in Marathi wedding cues (sindoor curtain ruled in gold, Devanagari numerals, the सात वचने couplet, Paithani silk), with a darkroom "developing" idea that shows only on the 404 and perhaps in the hero's mid-reveal.
**Critic overall: 6.65** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale)
**Jury estimate: about 7.8** (critic + 1.1, the offset measured on two recent Sites of the Day)
**Band, from the estimate:** Site of the Day range (7.2 and up)

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 6.5 | d-01 works as a poster; one type system and a disciplined palette (d-02, d-03); designed 404 and gold focus rings. Cost: logo in two faces (d-01 nav vs d-07 footer), empty bands (d-06, d-04, m-05), near-empty process cards (d-05), stray preview at the left edge (d-03), pinned Stories intro under the nav (d-02), cursor label over CTA text (h-01) |
| Usability (30%) | 6.5 | Throttled LCP 964 ms, CLS 0.001, complete reduced motion (r-01, r-02). Cost: curtain and counter replay from the 404 (d-90-a/b), first screen settles at 4029 / 5277 ms, phone scroll 42 fps with a 750 ms frame, 404 has no nav |
| Creativity (20%) | 7 | Subject-specific cues: Devanagari numerals, vows couplet, Paithani silk, red-and-gold curtain, "This frame never developed." Cost: familiar kit structure; numbering stops after ३; process steps switch to Latin digits |
| Content (10%) | 7 | Real couples, towns and months; honest notes on photos and the form. Cost: "Capturing moments that last a lifetime." and "Collecting moments, not things." read as stock; About shows a camera product shot |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 5 | No canonical, robots.txt, sitemap or JSON-LD; 72-character title; 11 sentences twice in the HTML; 404 reuses the home title; h1 text split letter by letter |
| Animations/Transitions | 5 | noHoverChange empty; cards and CTAs move. Cost: no continuous page transition (404 to home replays the intro), three primary buttons only change a 1 px border (h-05, h-06, 404/h-01), phone scroll not smooth |
| Accessibility | 7.5 | 0 axe violations, skip link first, every focus stop visible, nothing hidden or moving under reduced motion. Cost: 16 buttons unnamed in the served HTML, 404 has no skip link, story-card text runs together |
| WPO | 5.5 | LCP 964 ms, CLS 0.001, JS 215 KB gz. Cost: ~7.6 MB by the audit's count (7.2 MB images), settle 4029 / 5277 ms, phone 42 fps |
| Responsive | 7.5 | No overflow, no small targets, recomposed phone hero, full-width form. Cost: process card proportions on the phone (m-04), 37% padding in m-05, a grey tile before load |
| Markup/Meta-data | 5.5 | OG/Twitter, og:image, favicon, viewport and alt pass. Cost: 16 FAILs for unnamed buttons, title over 70 characters |

## Fixes, most score first (critic's list, condensed)
1. [Design] One face for the logo (nav and curtain vs footer wordmark).
2. [Usability, Animations, WPO] Intro once, shorter, no counter; no replay coming back from the 404.
3. [Design, Usability, Animations] Hovers: no cursor label over CTA text (h-01); fill the pause pills and the 404 button (h-05, h-06, 404/h-01); one hover cue per Instagram tile (h-04); the services row's cursor label belongs on the link (h-03), preview clear of the title.
4. [Design, Responsive] Cut the empty bands (d-06, d-04, m-05); size the process cards to their content (d-05, m-04).
5. [Usability, WPO, Animations] Phone scroll FPS; image weight.
6. [Design, Creativity] One numbering system: Devanagari through the page, process steps १–४.
7. [Design, Usability] Pinned Stories header clear of the nav (d-02).
8. [Design] Hide the stray Services preview until a row is hovered (d-03).
9. [Content] Replace the stock lines; a photo of Krishna at work; a line per story.
10. [Design] Brand icons in cream; no grey placeholder tile (m-05); an Instagram tile without burned-in lettering (d-06).
11. [Usability, SEO] Nav and its own title on the 404.
12. [SEO] Canonical, robots.txt, sitemap, JSON-LD; shorter title; services list once; plain h1.
13. [Markup, Accessibility] Names on the gallery buttons in the served HTML; story cards read as sentences.

## Measured
- Mobile (4x CPU, slow 4G): LCP 964 ms, CLS 0.001, no loader detected (loaderMs null), settled 5277 ms; desktop settled 4029 ms.
- FPS: desktop 57, mobile 42 (worst frame 750 ms).
- axe serious/critical 0; overflow none; small targets 0; reduced-motion hidden text 0, nothing moving.
- Hover: noHoverChange 0; colorOnly 2 on home (Pause films, Pause gallery) and 1 on the 404.
- Idle motion: none at rest.
- Audit: 16 FAIL, 17 WARN; heaviest page ~7612 KB (JS 215 gz, CSS 12 gz, fonts 122, images 7232 as full-size JPEG candidates).

Not scored: anything stills can't show (how the curtain and the develop feel in motion, the cursor ring's lag).
