# Visual Direction

**Direction:** Cinematic Space × Futuristic Observatory  
**Status:** Foundation tokens and responsive navigation implemented; feature-specific components are refined as the product grows.

## Experience intent

EVENT HORIZON should feel like an advanced scientific observatory: atmospheric and visually compelling, while remaining usable as a serious computational learning environment.

The interface combines:
- Cinematic depth and restrained glow.
- Observatory-inspired readouts, controls, and data panels.
- Clear hierarchy and readable mathematics.
- Visual effects that explain state or spatial relationships instead of competing with the science.

## Design tokens

The initial shared tokens are maintained in `src/styles/tokens.css`.

| Token role | Value |
|---|---|
| Deep Space | #080B14 |
| Nebula Navy | #101725 |
| Observatory Cyan | #42D6E8 |
| Cosmic Amber | #F2A65A |
| Stellar White | #E8EDF5 |
| Muted Data | #8995A8 |

The same file defines font stacks, content width, page gutter, minimum touch-target sizing, and motion timing. Components should consume shared tokens rather than copy brand values.

## Typography

- Display headings: Space Grotesk with system fallbacks.
- Body: Inter with system fallbacks.
- Scientific values: IBM Plex Mono with system monospace fallbacks.

External font loading is an enhancement, not a runtime requirement. The site remains readable if the font provider is unavailable.

## Responsive composition

- Desktop can use broad, multi-panel compositions around a central visualization.
- Tablet reorganizes panels according to available width.
- Mobile navigation remains visible and uses a second row rather than disappearing.
- Feature controls stack vertically on narrow viewports.
- Content must not create unintended horizontal scrolling at 320px and above.

Responsive browser checks cover 320px, 360px, 390px, 768px, 1024px, and 1440px.

## Motion and accessibility

Use motion to communicate state and spatial relationships. Respect `prefers-reduced-motion`. Preserve visible keyboard focus, semantic labels, sufficient contrast, and touch-friendly controls. Avoid effects that obscure equations, labels, or results.

## Scientific honesty

Decorative artwork must be distinguished from computed scientific output. Each scientific visualization must name its model and state whether it is schematic, illustrative, or calculated.
