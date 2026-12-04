# Stories By Krishna Ghodmare (localhost:3100): jury score, round 5
Estimate, not affiliated with Awwwards. Independent critic (a new subagent, evidence only), from 2 pages (home, 404) on 4 Dec 2026.

**The idea, as the critic read it:** a one-page portfolio for a Maharashtra wedding photographer that presents each couple as a numbered "story", styled like the wedding itself: red and gold on near-black, a red cloth with a gold border as the intro, Devanagari numerals on every section, a Marathi vow couplet in the hero, and a darkroom 404 ("This frame never developed.").
**Critic overall: 7.0** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale)
**Jury estimate: about 8.1** (critic + 1.1, the offset measured on two recent Sites of the Day)
**Band, from the estimate:** Site of the Day range (7.2 and up)

The first round-5 shoot (shots-5) was replaced before scoring. The 404's new nav links answered hover with colour alone, which was fixed, and that shoot's phone scroll sample (46 fps, worst frame 167 ms) did not reproduce: the re-shoot (shots-5b) measured 59 fps and 33 ms.

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 7 | **For:** d-01 works as a poster; display names over the portraits; gold Devanagari numerals and the "१/८" counter; a designed 404; one palette throughout. **Against:** the wordmark (a Times-like serif, "STORIESBY" unspaced); a flat 4×2 Instagram grid; process steps on four unrelated backgrounds; the couplet looking like a generic sans; a straight apostrophe; the focus ring square on the 404 but a pill on home |
| Usability (30%) | 7 | **For:** throttled phone LCP 916 ms, CLS 0; 60 / 59 fps; the nav marks the current section; no overflow, no small targets; reduced motion clean; every hover answers. **Against:** the red curtain at first paint, replayed from the 404 to home; phone settled 5370 ms against 4509 ms for the 404; films play only on Instagram |
| Creativity (20%) | 7 | **For:** one subject-specific idea carried as a system (numerals, couplet, cloth intro, WhatsApp booking, darkroom 404). **Against:** familiar layouts; the concept decorates more than it drives |
| Content (10%) | 7 | **For:** real couples, towns, venues and months; plain service lines; honest labels; real photographs. **Against:** the stock hero line; film subtitles like Instagram captions; no story text; an AI About image; the first story and both first films are the same couple |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 8 | audit-5b: 0 FAIL; one h1 per page; distinct titles; a designed 404. One page crawled |
| Animations/Transitions | 8 | The curtain covers the 404-to-home change with no blank frame; one hover language; nothing idles. Not 9: the transition is the intro replaying; worst phone frame 33 ms |
| Accessibility | 8 | axe 0; skip link first; every focus stop visible; reduced motion clean; pause controls. Leads: 143 contrast checks unverified; two covered targets |
| WPO | 7 | Phone LCP 916 ms, CLS 0, JS 219 KB gz, desktop settled 2547 ms. Page about 6693 KB by the audit's count |
| Responsive | 8 | No overflow, no small targets; rebuilt phone layouts. Leads: a 160 px gap on m-03; the 404's phone header differs |
| Markup/Meta-data | 8 | audit-5b: 0 FAIL |

## Change from round 4
| Area | Round 4 | Round 5 |
|---|---|---|
| Design | 7 | 7 |
| Usability | 7.5 | 7 |
| Creativity | 7 | 7 |
| Content | 7 | 7 |
| Critic overall | 7.15 | 7.0 |
| Jury estimate | about 8.3 | about 8.1 |
| Semantics/SEO | 8 | 8 |
| Animations/Transitions | 7 | 8 |
| Accessibility | 8 | 8 |
| WPO | 7 | 7 |
| Responsive | 8 | 8 |
| Markup/Meta-data | 8 | 8 |

## What was done with the round-5 list
- **Done** (gstack /design-review, one commit each; see docs/qa/gstack-design-review.md):
  - process steps on one tonal ramp with one hairline and no washed photo;
  - the pill focus ring on the wordmark and the 404 links;
  - the couplet at 21.6 px, so Tiro's serif reads;
  - the curly apostrophe;
  - a firmer shadow under the couple names.
- **Kept:**
  - The wordmark is the studio's logo.
  - The curtain from the 404: round 4 asked for exactly this transition, and it lifted Animations to 8; round 5 counted the same replay against Usability.
  - The hero line is the studio's bio (rule 5).
  - Story pages and an on-site film player are next steps, not in demo scope.
  - The About photo of Krishna is TODO(client).
  - Page weight is the audit's count of full-size JPEG candidates.
- **Not done:** a staggered, captioned Instagram grid. It mirrors the feed on purpose, and the studio's own feed order is the content.

## Measured (shots-5b)
- Phone (4x CPU, slow 4G): LCP 916 ms, CLS 0, load 3021 ms, settled 5370 ms (the script's floor is load + 1.8 s).
- Desktop: settled 2547 ms, LCP 456 ms, CLS 0.
- FPS: desktop 60 (worst 17 ms), phone 59 (worst 33 ms).
- axe serious and critical 0; no overflow; no small targets; reduced motion clean; noHoverChange 0, colorOnly 0; idle motion false.
- Audit: 0 FAIL, 1 WARN (page weight ~6693 KB as full-size JPEG candidates).
- 404: settled 2757 ms, LCP 576 ms, CLS 0.011, FPS 61 / 60.

**Not scored:** curtain and letter timing, the pinned scroller and stacked cards on a phone, autoplaying films, the mobile menu, the About text, the contact form and the footer.
