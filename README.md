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

Serve the site directory with JavaScript module MIME type. No runtime packages, external calls, account, audio, collection, or persistence. Node 24 npm test; browser fixture uses pinned test-only Playwright and existing Chrome. In-memory model verification passed at candidate preparation. Actual hosted browser, CodeQL extraction and deployment are unverified until the corresponding gates complete. No release, license or registry distribution is included.