# Design audit: localhost:3100 (gstack /design-review --quick)

| Field | Value |
|---|---|
| Date | 2026-12-05 |
| Target | http://localhost:3100, production build (home and 404) |
| Depth | Quick: home plus the 404 (the site has no other pages) |
| Driver | gstack headless browser (`$B`); Aside is macOS-only |
| Design system | DESIGN.md, spec format: its tokens are normative |
| Classifier | Persuade/Experience hybrid: a portfolio that should lead to a booking |
| Detector | impeccable engine 0.1.31, DOM mode: 19 → 19 (one rule, `cramped-padding`, every hit a false positive; 0 slop) |
| Outside voices | Codex not installed; the Claude design subagent stopped at the account's usage limit. Primary review only |
| Guardrails from the approved plan | No `$D` image mockups (they could show people); documented brand waivers (display above 6rem, bone/serif/sindoor from the studio's logo, the gallery marquee) are not findings |

## First impression
- The site communicates **a wedding photographer's portfolio in a cinematic, editorial key**.
- I notice **the thin serif "Stories" crossing three prints, with the bride in the centre print holding the frame**.
- The first three things my eye goes to: **the centre portrait, the "Stories" masthead, the red "Book your date"**. That is the intended order (photo, name, action).
- One word: **cinematic**.
- Page Area Test: every area of the first screen is nameable in two seconds (nav, what and where, prints with the masthead, the bio, the CTAs, the couplet).

## Inferred design system (rendered)
- **Fonts:** Satoshi (text), Zodiak upright and italic (display), Tiro Devanagari Marathi (couplet, numerals). Three families.
- **Colours:** the DESIGN.md palette (ink, ink-2, bone, sindoor, sindoor-soft, haldi, smoke, umber, line). The other browns in the scan are per-photo loading tones.
- **Headings:** h2 chapter headings at 57.6 px; the About name and the Instagram handle at h1 size by design. The process step titles (h3, 86.4 px) outranked their own chapter heading (FINDING-002).
- **Small targets:** the skip link and the nav "Book a date" are 42 px tall, and the "Films" nav link is 38 px wide. All pass WCAG 2.5.8 (24 px); 44 px is the AAA target.

## Trunk test
- **Home:** pass (site, page, sections, options and "you are here" via the nav indicator; search is not applicable to a one-page site).
- **404:** pass on desktop. Partial on phones, where the header has no menu, though the body links to three chapters.

## Litmus checks
| Check | Answer |
|---|---|
| Brand unmistakable in the first screen | Yes |
| One strong visual anchor | Yes (the centre print) |
| Understandable from headlines alone | Yes (nine numbered chapters) |
| Each section has one job | Yes |
| Cards necessary | Yes (the process cards are the step-by-step interaction) |
| Motion improves hierarchy or atmosphere | Yes (the develop, the antarpat) |
| Premium without decorative shadows | Yes |

Hard rejections: none apply.

## Findings and fixes
| # | Impact | Category | Finding | Status | Commit |
|---|---|---|---|---|---|
| 001 | High | Interaction | "Skip to content" jumped to the first chapter, past the h1 and booking links. Once Lenis loads, in-page jumps never moved focus, so keyboard focus stayed in the header | verified: Enter on the skip link focuses `<main>`, and the next Tab is "Book your date"; a nav click moves focus to its section | bc4426b |
| 002 | Medium | Typography | Process step titles (h3, 86 px) larger than their chapter heading (h2, 58 px) | verified: 49 px under 58 px | 2723f4b |
| 003 | Medium | Color | Process tones and the About frame's paper shade were hex literals outside the tokens | verified: tokens `darkroom`, `safelight`, `developer`, `bone-2` in DESIGN.md and `@theme`; gradients from `sindoor` and `haldi` | 50000aa |
| 004 | Polish | Content | Film captions joined their parts with literal "·" (read aloud) | verified: dots drawn by CSS, commas spoken | 4fdde57 |
| 005 | Polish | Visual | A second glass layer (backdrop blur) on the film labels; DESIGN.md keeps glass to the pill nav | verified: solid ink, no blur | 64eb0bd |
| 006 | Polish | Typography | Straight apostrophe in "Let's tell your story" | verified: "Let’s" | d2d9a95 |
| 007 | Medium | Spacing/visual | Process cards: a 16% photo washed "Plan the day" grey-brown and the borders changed per card, so the ramp read as four unrelated backgrounds (jury round 5) | verified: one ramp, one hairline, no photo | f803228 |
| 008 | Polish | Interaction | The focus ring was a square box on the wordmark and the 404 links, a pill elsewhere (jury round 5) | verified: pill rings | 03f3b77 |
| 009 | Medium | Typography | The couplet at 18 px read as a generic Devanagari sans | verified: 21.6 px on desktop; the hero still clears its CTA row by 29 to 34 px at 1280×720, 1366×768 and 1440×900 | 525294f |
| 010 | Medium | Color | Cream names over cream clothing (3.5 to 4.3:1) | verified: a tighter shadow under the names | 673278c |

Also re-measured: the process placeholder heights after 002 (16ff51f).

## Deferred (need the studio's facts; truth rule)
| Impact | Persuade check | What it needs |
|---|---|---|
| High | Named objections: price, availability, travel, delivery time, answered where they arise | The studio's answers (TODO(client)) |
| Medium | Proof beside claims | Supplied reviews, if the studio wants them shown |
| Medium | A risk reversal the business really offers | Only if the studio offers one (for example a free first call) |
| Polish | The 404's phone header has no menu | Bring the home menu to the 404 on a later pass |

## Goodwill (first visit)
```
Goodwill: 70 ████████████████████░░░░░░░░░░
  Step 1: Home             70 → 80  (+10 top task obvious: "Book a date" in the nav and the hero)
  Step 2: First visit      80 → 65  (-15 splash: the antarpat, about 1 s and skippable)
  Step 3: Stories, films   65 → 65  (real couples, places and months)
  Step 4: Contact          65 → 70  (+5 upfront: "Nothing is stored on this site")
  Step 5: Pricing          70 → 55  (-15 hidden information people want: no prices, by the truth rule)
  FINAL: 55/100 (needs work, both drains are deliberate or blocked on the client)
```

## Scores
| | Baseline | Final |
|---|---|---|
| Design score | B+ | A- |
| AI slop score | A | A |
| Detector | 19 (all false positives) | 19 (all false positives) |

Category grades, baseline → final:
- Visual hierarchy: A → A
- Typography: B → A
- Spacing and layout: B+ → A
- Colour and contrast: B → A
- Interaction states: B → A
- Responsive: A → A
- Content: C+ → C+ (deferred items)
- AI slop: A → A
- Motion: A → A
- Performance feel: A → A

PR summary: Design review found 10 issues and fixed all 10. Design score B+ → A-, AI slop score A → A. Four Persuade items are deferred until the studio supplies its facts.
