# QA Report: Stories By Krishna Ghodmare (demo homepage)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-04 |
| **URL** | http://localhost:3100 (production build) |
| **Branch** | main |
| **Commit** | f980a89 (2026-12-04) |
| **PR** | — |
| **Tier** | Quick |
| **Scope** | Home page, its navigation targets, the 404 route, phone and tablet widths |
| **Probe budget / guarded command time** | 180 s / about 75 s used (deadline never expired) |
| **Pages visited** | 2 (home, 404) |
| **Screenshots** | 5 |
| **Framework** | Next.js 16 (App Router) |
| **Phones** | Chromium responsive pass at 375×812 (and 768×1024); real device still needed (/ios-qa): Safari on an iPhone for the pinned stories rail and the menu sheet |

Driver: gstack's headless browser (`$B`). Aside is macOS-only and absent on this Windows host. Charters: [charters.md](charters.md).

## Health Score: 100/100 (provisional: Quick coverage)

| Category | Score |
|----------|-------|
| Console | 100 |
| Links | 100 |
| Visual | 100 |
| Functional | 100 |
| UX | 100 |
| Content | 100 |
| Performance | not tested in this pass (local Lighthouse: mobile 92, desktop 99, docs/qa/lh-*-final) |
| Accessibility | not tested in this pass (axe clean in the Playwright suite; manual WCAG 2.2 pass in DECISIONS.md) |

Weighted over the tested categories only (Console, Links, Visual, Functional, UX, Content).

## Top 3 Things to Fix

No critical, high, medium or low issues were found in Quick scope.

## Console Health

| Error | Count | First seen |
|-------|-------|------------|
| none on the home page | 0 | http://localhost:3100/ |
| "Failed to load resource: the server responded with a status of 404 (Not Found)": the 404 document's own status, correct for a missing page, so not counted | 1 | http://localhost:3100/__qa-missing |

## Summary

| Severity | Count |
|----------|-------|
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| **Total** | **0** |

## What was checked

| Charter | Result | Checkpoint |
|---|---|---|
| 1. Home loads with hero, nav and booking CTAs; no console errors | Pass: 200, full interactive tree (skip link, wordmark, five nav links, "Book a date", "Book your date", eight story links, film controls), no console errors | [checkpoint 001](exploration-001.json) |
| 2. Same-origin links resolve | Pass: all 10 same-origin links answer 200 | [checkpoint 002](exploration-002.json) |
| 3. Nav targets land on their sections | Pass for Services: the section's top lands 16 px below the viewport top (the intended offset). The other four were checked as links and are covered by the Playwright anchor tests | [checkpoint 003](exploration-003.json) |
| 4. Unknown route renders the designed 404 | Pass: "This frame never developed.", two links home, title "Page not found · Stories By Krishna Ghodmare" | [checkpoint 004](exploration-004.json) |
| 5. Phone width without horizontal overflow | Pass on the visible width at 375 and 768 (see limits) | [checkpoint 005](exploration-005.json) |

Screenshots: [initial](screenshots/initial.jpg), [404](screenshots/page-404.jpg), [phone](screenshots/responsive-mobile.png), [tablet](screenshots/responsive-tablet.png), [desktop 1280](screenshots/responsive-desktop.png).

## Evidence verdict

The evidence tool's verdict is **inconclusive** (open: no evidence rows). That is final for this run: a browser-only run records no functional evidence rows, so the tool cannot mark it as passed. The browser health score above is reported separately.

## Limits

- The deadline guard ends the browse daemon that its first command starts, so state did not carry over between guarded commands. The baseline was re-run once outside the guard to start a daemon that lived; every later probe ran guarded.
- Only the Services jump was clicked. The other nav targets were checked as links and are covered by tests/home.spec.ts.
- The responsive captures are stitched full-page images. Deferred sections (`content-visibility`) and the pinned Stories runway render blank or repeated in them, so overflow was judged on the visible width only. The Playwright overflow test (320 to 1440 px) and the jury's phone frames cover real layout.
- Not in Quick scope: the form (a valid submit opens WhatsApp, an external site), the lightbox, and the films and gallery controls.

## Fixes Applied

None: no critical or high issue to fix at the Quick tier.

## Regression Tests

None added: no defect was reproduced.
