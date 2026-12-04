# Stories By Krishna Ghodmare (localhost:3100): jury score, round 3
Estimate, not affiliated with Awwwards. Independent critic (a new subagent, evidence only), from 2 pages (home, 404) on 4 Dec 2026.

**The idea, as the critic read it:** a one-page portfolio built on the darkroom. Photographs arrive as colour negatives and develop into prints, and the 404 says so outright ("This frame never developed."). It is set in sindoor red, gold and black, with Devanagari numerals, a Marathi couplet and paithani silk.
**Critic overall: 7.0** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale)
**Jury estimate: about 8.1** (critic + 1.1, the offset measured on two recent Sites of the Day)
**Band, from the estimate:** Site of the Day range (7.2 and up)

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 7 | **For:** the serif "Stories" across a staggered three-photo collage, with the Marathi couplet answering the English line (d-01); gold Devanagari numerals as one system; cream floods on hover; gold focus rings; footer on paithani silk; the darkroom 404. **Against:** the last story card still half negative when the counter reads ८/८ (d-03); "८ Films & reels" and "४ Films" at the same size (d-04); a stock 4×2 grid (d-06); an 8 px dark seam at the right edge (r-02); a mostly empty 404 nav pill |
| Usability (30%) | 7 | **For:** phone LCP 916 ms, CLS 0; clear nav; honest link names; nothing hidden or moving under reduced motion; pause buttons; every hover answers. **Against:** the first screen settles at 4.5 s (desktop) and 5.3 s (phone) against 2.8 s for the 404; 56–57 fps with one 83 ms phone frame |
| Creativity (20%) | 7 | **For:** the develop fits the subject (d-90-a to c); the 404 names it; the numerals and couplet place it in Maharashtra. **Against:** only the hero, the story cards and the 404 use it; services, films, process and the grid are familiar patterns |
| Content (10%) | 7 | **For:** real couples with ritual, town and month; an honest note on where the work comes from; plain process copy; a real phone number; the AI image is labelled. **Against:** stock lines (d-01, d-07, m-04); "Stories" tells no story; About opens on an AI still life |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 8 | audit-3: 0 FAIL, 1 WARN (page weight); one h1 per page; distinct titles; a designed 404. Only one page crawled |
| Animations/Transitions | 7 | Every hover pair responds; the home page develops in; nothing moves under reduced motion. Misses: no continuity between pages; the develop unfinished in d-03; blank side boxes in d-90-b; an 83 ms phone frame |
| Accessibility | 8 | axe clean; skip link first; no invisible focus stop; reduced motion honoured; pause controls. Leads not scored: 144 nodes axe couldn't check for contrast; 2 covered hover targets |
| WPO | 6 | Phone LCP 916 ms, CLS 0, JS 217 KB gz. Page about 6929 KB by the audit's count; first screen settles at 4.5 / 5.3 s against 2.6 s |
| Responsive | 8 | No overflow, no small targets; the phone layout is recomposed (one-photo hero, accordion, stacked cards, two-column grid) |
| Markup/Meta-data | 8 | audit: 0 FAIL; descriptive accessible names |

## Change from round 2
| Area | Round 2 | Round 3 |
|---|---|---|
| Design | 7 | 7 |
| Usability | 7 | 7 |
| Creativity | 7 | 7 |
| Content | 7 | 7 |
| Critic overall | 7.0 | 7.0 |
| Jury estimate | about 8.1 | about 8.1 |
| Semantics/SEO | 8 | 8 |
| Animations/Transitions | 7 | 7 |
| Accessibility | 7 | 8 |
| WPO | 6 | 6 |
| Responsive | 8 | 8 |
| Markup/Meta-data | 8 | 8 |

## Fixes, most score first (critic's list, condensed), with what was done before round 4
1. **[Design, Animations] The develop never finishes (d-03, d-02, m-02).** **Done:**
   - The develop line is now the track's own right edge (the screen less the gutter). A card develops as it slides in, so every card wholly on screen is a print, including the last one when the scrub ends.
   - Checked at the end of the scrub: all three cards on screen are fully developed.
   - The feathered edge is now a fifth of the card, up from 12%.
2. **[Content, Creativity, SEO] "Stories" has no stories.** **Not done:**
   - Inner pages are out of this demo's scope; the brief lists them as next steps.
   - A few lines per couple would need moments the studio hasn't given (brief rule 1).
3. **[Usability, WPO] The first screen settles at 4541 / 5262 ms.** **Partly done:**
   - The desktop side prints now load at once. Lazy loading had left them as flat tone boxes on a cold cache (d-90-b). Phones request neither of them.
   - They clip in 0.1 s after the centre print starts developing, down from 0.2 s.
   - The cloth drops at 0.45 s and is gone by 0.95 s (was 0.6 to 1.2 s). The intro settles 1.8 s after first paint (was 1.95 s).
   - Measured: in the shoot's freshly started browser, the first paint itself takes about 1.7 s, while a second context paints in 0.1 s. The phone figure is the script's floor (load + 1.8 s). Neither is the intro.
4. **[Design, Usability] Section and item numbers look alike (d-04, d-06, m-02).** **Done:**
   - Service numbers are small grey text.
   - Service titles stay under the chapter headings' size (3.1vw against 4vw).
   - On phones the story caption hangs beside its numeral, so a wrapped line starts under the event.
5. **[Design] The wordmark reads "STORIESBY".** **Kept:** it is the studio's own logo. The hero eyebrow now breaks after "films", with "Maharashtra, India" on its own line.
6. **[WPO] Page weight of about 6929 KB.** **Not changed:** images are already AVIF/WebP at their displayed widths and lazy below the hero. The audit counts the largest JPEG candidate of each srcset, not what a browser downloads.
7. **[Design, Creativity] The Instagram grid.** **Done:**
   - The watermarked frame is cropped above the watermark, in the grid and in the gallery, where the same frame appeared.
   - The bordered frame is cropped inside its baked-in 13 px border.
   - Tiles developing on entry: not done, since a still taken mid-develop is exactly what item 1 objected to. Instead, the darkroom reaches the process cards: they run from a safelight-red first step through the developer's amber to a paper print for "Delivery".
8. **[Usability] One 83 ms frame on the phone.** **Not changed:**
   - Films start only after half of one has been in view for 0.6 s.
   - The gallery's ticker returns early off screen.
   - The lead was not reproduced.
9. **[Content] Stock copy (d-01, d-07, m-04).** **Not done:** these are the studio's own lines (brief rule 5).
10. **[Design] An 8 px dark seam at the right edge (r-02, d-00).** **Done:**
    - The shoot's headless browser hides the scrollbar, but `scrollbar-gutter: stable` still reserved its 8 px.
    - The gutter is now held only while the menu locks scrolling, and only where a classic scrollbar takes width.
    - Checked: the body is 1440 px wide at 1440.
11. **[Design] The 404 nav pill is mostly empty, and "४०४" is small.** **Done:** the pill is sized to its two controls (249 px). "४०४" is a haldi numeral up to 4.5 rem.
12. **[Content] An AI image in About.** **Not done:** it stays until the studio sends a photo of Krishna at work (TODO(client)).
13. **[Accessibility] Two covered hover targets.** **Checked, both false positives:**
    - "Open photo: Ganesh and Shruti" is a marquee tile off screen to the right; the script tests the point without checking x.
    - "Previous films" is disabled at the start of the row (no pointer events), so the point lands on the row behind it.

**Accessibility pass alongside (WCAG 2.2 AA, manual):**
- **Focus kept on screen:**
  - Story cards move the scrub so a focused card is on screen.
  - Gallery photos hold the wall and slide their row into view; the row is now `overflow-clip`, which focus can't scroll.
  - Films come to their snap position.
  - Controls keep 5 rem clear of the fixed pill and 1.5 rem of the bottom edge.
- **Forms:** field borders went from 1.4:1 to 3.3:1. The date field now shows its ring from either Tab direction. Errors sit outside the labels and the asterisk is hidden from screen readers.
- **Forced colours:** the wordmark and icons follow the system text colour, solid buttons get a border, the menu lines and sheet are drawn in system colours, and Threads switches to its light variant on a light theme.
- **Motion:** the phone hero's 5 s photo cycle has a pause button.
- **Menu:** focus moves into it at 0.2 s rather than 1.1 s. It no longer has aria-modal, which hid its close button. The pause buttons lost aria-pressed, since their labels already change.

## Measured
- **Phone** (4x CPU, slow 4G): LCP 916 ms, CLS 0. Load 2996 ms; settled 5262 ms, which is the script's floor (load + 1.8 s).
- **Desktop:** settled 4541 ms. LCP 1660 ms, first paint in a freshly started browser.
- **FPS:** desktop 57 (worst frame 33 ms), phone 56 (worst 83 ms).
- **Accessibility:** axe serious and critical 0. No overflow, no small targets; under reduced motion nothing is hidden and nothing moves.
- **Hover:** noHoverChange 0, colorOnly 0; covered: 2 (both false positives, item 13).
- **Audit:** 0 FAIL, 1 WARN (page weight ~6929 KB: html 33, JS 217 gz, CSS 13 gz, fonts 122, images 6545 as full-size JPEG candidates).
- **404:** settled 2758 ms, LCP 552 ms, CLS 0.011, FPS 60 / 60.

**Not scored:** anything stills can't show (how the curtain, the develop and smooth scrolling feel), video playback, the About copy, the gallery section and the contact form.
