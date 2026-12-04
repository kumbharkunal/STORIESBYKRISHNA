# /qa --quick charters (localhost:3100, production build)

Surface: browser only. Driver: gstack headless browser (`$B`); Aside is macOS-only and absent on this Windows host. Target is LOCAL. Budget: 180 s (Browser Quick).

| # | Contract | Risk | Entrypoint | Isolation | Exit condition |
|---|---|---|---|---|---|
| 1 | The home page loads with the hero, pill nav and booking CTAs, and no console errors | First impression broken; a hydration error | `$B goto http://localhost:3100/` | Fresh headless session, no cookies | Snapshot shows the h1, the nav links and "Book your date"; `console --errors` is empty |
| 2 | Same-origin links resolve | Broken anchors or routes | `$B links`, then HEAD on each same-origin URL | Local HEAD requests only | Every same-origin link answers 2xx |
| 3 | The top nav targets (Stories, Services, Films, About, Contact) land on their sections | Anchor jumps miss or a section fails to render | Click each nav link | Same session | Each target section's top is near the viewport top after the click |
| 4 | An unknown route renders the designed 404 with a way home | A blank or framework 404 | `$B goto http://localhost:3100/__qa-missing` | Same session | The page shows "This frame never developed." and a home link |
| 5 | A 390 px phone viewport renders without horizontal overflow | Layout overflow on phones | `$B responsive` or a viewport change | Same session | `scrollWidth <= innerWidth` |

Not in quick scope: form submission (opens WhatsApp, an external site), the lightbox, the films and gallery controls (already covered by the Playwright suite and the jury rounds).
