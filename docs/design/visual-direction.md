# Visual Direction

**Direction:** Cinematic Space × Futuristic Observatory  
**Status:** Accepted visual direction; detailed tokens and components will be refined during implementation.

## Experience intent

EVENT HORIZON should feel like an advanced scientific observatory: atmospheric and visually compelling, while remaining usable as a serious computational learning environment.

The interface combines:
- Cinematic depth, restrained glow, and carefully directed motion.
- Observatory-inspired data panels, controls, and scientific readouts.
- Clear hierarchy, readable typography, and low visual clutter.

## Initial palette

| Role | Color |
|---|---|
| Deep Space | #080B14 |
| Nebula Navy | #111827 |
| Observatory Cyan | #42D6E8 |
| Cosmic Amber | #F2A65A |
| Stellar White | #E8EDF5 |
| Muted Data | #8995A8 |

These are initial design tokens, not a requirement to use every color in every component.

## Typography direction

- Headings: Space Grotesk
- Body: Inter
- Scientific values and notation: IBM Plex Mono

Font loading must be resilient: provide system fallbacks and avoid making the application unusable when an external font cannot load.

## Motion and effects

Use motion to communicate state, spatial relationships, and scientific behavior. Prefer restrained transitions, purposeful camera movement, and data-driven animation.

Respect `prefers-reduced-motion`. Avoid effects that obscure labels, equations, controls, or data.

## Responsive composition

- Desktop may use broad multi-panel compositions around a central visualization.
- Tablet should reorganize panels according to available width.
- Mobile should prioritize the visualization and expose controls through compact, touch-friendly sections.
- Never force a desktop control panel into an unreadable narrow column.

## Scientific honesty

Decorative space imagery must be distinguishable from computed scientific output. Every scientific visualization must identify the model or clearly state when it is illustrative.
