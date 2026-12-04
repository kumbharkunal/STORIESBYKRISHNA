# Motion census (Awwwards MCP)

Run on the local production build (http://localhost:3100, 1440×900), 4 Dec 2026, with `get_motion_dna` and `analyze_scroll_map` (`scrubProbe`, `compact`).

**First run: 0 triggers found.** GSAP is bundled as a module, so the analyzers could not see it. `src/lib/gsap.ts` now puts `gsap` and `ScrollTrigger` on `window` once they load, as GSAP's script build does. The numbers below are from the second run.

## Motion DNA

| Field | Value |
|---|---|
| Stack | GSAP + ScrollTrigger, Lenis (scroll model), WebGL (hero develop) |
| ScrollTriggers | 15, of which 12 scrubbed |
| Pins | 0 (Stories is held with CSS sticky; Process cards stack with CSS sticky) |
| Durations | p25 800 ms, median 900 ms, p75 950 ms |
| Easing | power3 (15 uses: the Services print following the pointer), outQuint (3), outExpo (2), Lenis's own curve (1), expo (1) |

CSS keyframes run the intro before GSAP loads. The first run, before GSAP was visible, counted 12 of them, with 30 ms steps between the title letters and 40 ms between the fades.

## Scroll map (document px at 1440×900)

| Section | Trigger | Start → end | Kind |
|---|---|---|---|
| Hero | 4 parallax layers | 0 → 900 | scrub |
| १ The Promise | words brighten | 455 → 948 | scrub |
| २ Stories | sticky section, track and per-card develop | 1603 → 4258 | scrub (one trigger for the whole track) |
| ५ Behind the lens | print reveal, inner scale | 6913 → 8437 | play once |
| ६ How it works | covered card scales to 0.94 and dims (×3) | 7999 → 9116 | scrub |
| Footer | logo draws in | 12135 → 13099 | play once |

Not on this map, because they are not scroll-driven:
- **Services:** the print follows the pointer.
- **Gallery:** the rows run on the GSAP ticker and pause off screen.
- **Films:** loops start after 0.6 s half in view.
- **Menu sheet:** a timeline played on tap.
