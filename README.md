# Selenite Phase Register

![Original abstract phase engraving](site/art/plate.svg)

A silent, stylized geometry lab for the illuminated part of the visible Moon disk. An angle relative to new moon drives the exact idealized fraction and projected terminator. The separate inverse slider demonstrates the two angles that can have an equal fraction. No current sky conditions, dates, observing sites, eclipses, real positions, landing conditions, navigation or engineering calculations are provided.

## Study workflow

The draft angle θ is an integer from 0° through 360°. Native slider or preset buttons change only draft, and Apply commits it; Undo restores an earlier applied angle (up to 32 changed states), and Reset returns the 45° opening phase, clears history, sets inverse fraction to 50%, and removes illustrative mirror. The mirror checkbox flips the disk illustration only, not fraction, angle, orbit or history. The inverse slider is independent and reports two continuous angle estimates for integer fractions 0–100%; it never changes the applied disk.

| Input | Phase | Ideal illuminated disk |
| --- | --- | --- |
| 0° / 360° | New Moon | 0% |
| 45° | Waxing crescent | 14.645% |
| 90° | First quarter | 50% |
| 135° | Waxing gibbous | 85.355% |
| 180° | Full Moon | 100% |
| 225° | Waning gibbous | 85.355% |
| 270° | Last quarter | 50% |
| 315° | Waning crescent | 14.645% |

The names distinguish exact major angles and the intervals between them. The model fraction is (1−cos θ)/2. On a normalized unit disk, if y is vertical and h=√(1−y²), the waxing terminator has x=cos θ·h and the bright region is on its right. For waning the terminator has x=−cos θ·h and bright is on its left. The graph uses a circular semicircle arc and an elliptical arc of horizontal radius R·|cos θ|, collapsed to a straight line at quarter phases. New phases hide the illuminated region; Full fills the entire disk. The schematic relative-angle marker on an arbitrary circle is a separate illustration, not to scale.

```text
Draft relative angle → Apply → immutable computed phase
                              │
             ┌────────────────┴──────────────┐
             │                               │
       exact area fraction          circle / ellipse arc
             │                               │
        numeric receipt             actual bright SVG path
                                             │
                                  optional illustration mirror

Independent inverse fraction → two angle branches
```

## Sources and provenance

[NASA Moon Phases](https://science.nasa.gov/moon/moon-phases/) and [NASA Lunar Phases Interactive Lab](https://science.nasa.gov/learn/heat/resource/lunar-phases-interactive-lab/) establish general teaching principles about reflected sunlight, visible illumination and phase names. The [2026 NASA Space Apps Lunar Landing Site Navigator challenge](https://www.spaceappschallenge.org/2026/challenges/lunar-landing-site-navigator/) inspired a broad educational lunar visualization idea only. This register is **not a solution to that operational challenge**, provides no landing analysis or mission-planning support, and claims no contest participation, affiliation, approval or award. The implementation, diagram, decorative illustration and written design are original; no NASA imagery, chart, code, logo or layout was copied.

## Source and verification

- `site/model.mjs`: bounded phase model, exact arc path, independent inverse and draft history.
- `site/app.mjs`: native angle and fraction controls, actual SVG geometry and state receipts.
- `site/art/plate.svg`, `site/style.css`: independently authored editorial optical instrument design.
- `tests/model.test.mjs`: all 361 angles, exact path area checks, 361,000 sampled chord checks, 202 inverse branches, exact phase names and transactions.
- `tests/browser.cjs`: real SVG point inclusion, native angle keys and touch Apply, exact quarter paths, inverse isolation, mirror, Undo/Reset and overflow for 4 widths × 2 motion preferences.
- Pinned Pages workflow and CodeQL with documented full JavaScript extractor opt-in, no analysis suppressions.

[Model](docs/MODEL.md) · [Provenance](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

Serve the site directory with JavaScript module MIME type. No runtime packages, external calls, account, audio, collection, or persistence. Node 24 npm test; browser fixture uses pinned test-only Playwright and existing Chrome. In-memory model verification passed at candidate preparation. The observed hosted and live verification is recorded below. No release, license or registry distribution is included.

## Observed verification — 29 December 2026

[Live register](https://brajesh31-dev.github.io/selenite-phase-register/) · [Pages and responsive browser checks](https://github.com/brajesh31-dev/selenite-phase-register/actions/runs/52468689024) · [CodeQL](https://github.com/brajesh31-dev/selenite-phase-register/actions/runs/52468689038) all passed at source commit `6071988e633f52aa3a2a285567c43290ede419a9`. CodeQL's actual log reported 4 of 4 JavaScript files and 2 of 2 Actions files scanned, with successful upload.

Independent live interaction: opening 45° waxing crescent, 14.645%, actual outer arc sweep 1 and elliptical radius 63.6396103068. Selecting First quarter set draft90 without changing the applied disk until Apply; then 90°, 50.000% and right semicircle. Last quarter270° retained50.000% and switched to the opposite sweep. Mirror applied `translate(240 0) scale(-1 1)` with no change to the numerical fraction, as seen in the rendered disk. Keyboard inverse25% produced 60°/300° without changing applied270. Full180 gave100% with two circular arcs; New0 gave0% and empty bright path. Undo restored Full; Reset restored45°/14.645%, history0, inverse50% and mirror off. Actual visual rendering was checked; no audio or real observations. Main only; zero open pull requests/issues. All four GitHub security lists showed zero open alerts at the check, not a guarantee of perfect security.
