# Stories By Krishna Ghodmare (localhost:3100): jury score, round 4
Estimate, not affiliated with Awwwards. Independent critic (a new subagent, evidence only), from 2 pages (home, 404) on 4 Dec 2026.

**The idea, as the critic read it:** a one-page portfolio for a Maharashtra wedding photographer that calls each couple a "story" and treats the site as a darkroom: a safelight-red intro, a hero that develops from a colour negative and a 404 that "never developed", inside a Marathi wedding look (vermilion, gold, Devanagari chapter numbers, a Marathi couplet). It added: from d-02 on, the darkroom half of the idea disappears.
**Critic overall: 7.15** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale)
**Jury estimate: about 8.3** (critic + 1.1, the offset measured on two recent Sites of the Day)
**Band, from the estimate:** Site of the Day range (7.2 and up)

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 7 | **For:** d-01 works as a poster (three photos crossed by the serif "Stories", italic byline, the couplet); one system of near-black, cream, vermilion and gold Devanagari chapter numbers; a designed 404; gold focus rings. **Against:** a Times-style wordmark with "STORIESBY" unspaced; familiar middle sections (d-04 to d-07); the same ~230 px gap before each chapter; process descriptions starting at different x (d-06); two unrelated hover labels (a grey "VIEW" disc, an outline "ASK" ring) |
| Usability (30%) | 7.5 | **For:** the eyebrow says what the site is; the nav marks the current section and hides on scroll; LCP 456 ms desktop, 896 ms throttled phone, CLS 0; pause buttons; a thumb-first phone layout; no hover without feedback. **Against:** phone scroll 56 fps with a 67 ms worst frame; two `hover.covered` entries |
| Creativity (20%) | 7 | **For:** one idea specific to the subject (the red intro, the develop, the darkroom 404) and local Devanagari numbers. **Against:** carried only partly; d-02 to d-07 are common patterns |
| Content (10%) | 7 | **For:** real couples with ceremony, town and month; specific service lines ("your लग्नपत्रिका"); honest notes on the Instagram source and the AI image. **Against:** a stock hero line; film titles that read like Instagram captions; an AI camera in About; stories without story text; a thin Delivery card |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 8 | audit-4: 0 FAIL, 1 WARN (page weight); one h1 per page; distinct titles; one indexable page |
| Animations/Transitions | 7 | Every hover answers with movement; the develop fits the idea. Misses: a hard cut from the 404 to a half-built home frame (d-90-a); phone scroll 56 fps, worst frame 67 ms |
| Accessibility | 8 | axe 0; skip link first; focus visible at every stop; nothing hidden or moving under reduced motion; link names say when they open a tab. 151 contrast checks unverified |
| WPO | 7 | Phone LCP 896 ms, CLS 0, JS 219 KB gz, desktop intro settled by 2554 ms. Page about 6693 KB by the audit's count |
| Responsive | 8 | No overflow, no small targets; the phone layouts are rebuilt. Minor: "Rushikesh" near the screen edge (m-02), an empty gap on m-03 |
| Markup/Meta-data | 8 | audit: 0 FAIL; link names carry context |

## Change from round 3
| Area | Round 3 | Round 4 |
|---|---|---|
| Design | 7 | 7 |
| Usability | 7 | 7.5 |
| Creativity | 7 | 7 |
| Content | 7 | 7 |
| Critic overall | 7.0 | 7.15 |
| Jury estimate | about 8.1 | about 8.3 |
| Semantics/SEO | 8 | 8 |
| Animations/Transitions | 7 | 7 |
| Accessibility | 8 | 8 |
| WPO | 6 | 7 |
| Responsive | 8 | 8 |
| Markup/Meta-data | 8 | 8 |

## Fixes, most score first (critic's list, condensed), with what was done before round 5
1. **[Creativity, Design, Animations] Carry the develop beyond the hero.** **Done:**
   - **Story cards:** they already develop from the negative as they slide in. Round 3 asked that every card on screen be a finished print, so a still now catches only the card entering at the edge.
   - **Services hover photo:** it now arrives as its safelight negative and develops under the pointer over 1.5 s. At the shoot's 700 ms it is visibly mid-develop.
   - **Cursor label:** one style everywhere, a solid safelight-red disc with a bone label, in place of the grey "VIEW" disc and the outline "ASK" ring.
   - **Process cards:** they already run from safelight red to a paper print (round 3).
2. **[Design] The wordmark.** **Kept:** it is the studio's own logo, drawn from their profile picture. A new mark is the studio's call.
3. **[Design] Spacing and details.** **Done:**
   - The gaps between chapters on the same background are about halved (services to films, gallery to Instagram: about 130 px at 1440, 80 px on a phone). The long pauses stay where the background changes.
   - The four process descriptions start on one column line (x 767).
   - The service numbers are gone. Round 3 read them as chapter numbers, and round 4 read them as too small, so the Devanagari numerals now belong to the chapters alone.
   - One cursor-label style (item 1).
4. **[Usability] Phone scroll and covered buttons.** **Not changed:**
   - The films and the gallery already stop off screen.
   - Both `hover.covered` entries are the known false positives: an off-screen marquee tile, and "Previous films" disabled at the start of the row.
   - Also: the cursor label is re-read after a scroll, so it no longer lingers over content that has moved under a still pointer.
5. **[Content] Stock lines and film titles.** **Partly done:**
   - The film cards now read like the story cards: the couple, the studio's own caption line in italic, then ceremony, place and month. Places are the reels' own location tags (Rajura, Samrat Celebration, Ghugus).
   - The hero line is the studio's own bio (brief rule 5). A sentence per story would be invented (rule 1).
6. **[Content] A photo of Krishna in About.** **Not done:** TODO(client).
7. **[WPO] Page weight.** **Not changed:** see round 3. The audit counts the largest JPEG candidate of each srcset.
8. **[Animations] 404 to home as one continuous transition.** **Done:**
   - Going home from the 404 now plays the antarpat on a first visit: the cut lands on the safelight-red cloth, which lifts off the developing hero. No half-built frame shows.
   - The 404 no longer marks the visit as seen, and its nav is the home pill item for item.
9. **[Responsive, Accessibility] Long names on the phone, and contrast over light photos.** **Done:** the scrim under the couple names is deeper (85% to 45% ink). "Rushikesh" sits on a card that is still sliding in at the screen's edge, not text overflowing its card.
10. **[Usability] "Services" highlighted at the top (d-90-a to d-91).** **Explained and fixed:**
    - It was the nav's hover pill. The shoot clicked the 404's centred wordmark, which sat where "Services" sits on home.
    - The 404 nav now has the home pill's geometry, so the pointer lands on the same item.

## Measured
- **Phone** (4x CPU, slow 4G): LCP 896 ms, CLS 0. Load 3003 ms; settled 5333 ms, which is the script's floor (load + 1.8 s).
- **Desktop:** settled 2554 ms, LCP 456 ms, CLS 0.
- **FPS:** desktop 60 (worst frame 33 ms), phone 56 (worst 67 ms).
- **Accessibility:** axe serious and critical 0. No overflow, no small targets; under reduced motion nothing is hidden and nothing moves.
- **Hover:** noHoverChange 0, colorOnly 0.
- **Idle motion:** true. At 70% down the page the gallery marquee runs below the parked pointer; it is designed to, with a pause button.
- **Audit:** 0 FAIL, 1 WARN (page weight ~6693 KB: images 6306 as full-size JPEG candidates; JS 219 gz).
- **404:** settled 2723 ms, LCP 564 ms, CLS 0.013, FPS 60 / 60.

**Not scored:** how the pinned scroll and the develop feel, the open phone menu, the contact form and footer (only button crops), and the About text.
