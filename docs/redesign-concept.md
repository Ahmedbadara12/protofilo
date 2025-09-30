# Portfolio Redesign Concept

## Design Intent
- Minimal, elegant aesthetic inspired by Brittany Chiang yet tailored to Ahmed's story.
- Dark-to-midnight gradient backdrop with vibrant cyan accents and soft neutrals for balance.
- Layered depth via soft glows, vector flourishes, and staggered reveals to keep attention on storytelling.
- Copy width held to roughly 60-68 characters with generous white space and consistent vertical rhythm.

## Palette
| Token | Hex | Usage |
| --- | --- | --- |
| `--bg-primary` | #060b17 | Primary background |
| `--bg-secondary` | #0b1324 | Panel and section background |
| `--text-primary` | #e2e8f0 | Body copy |
| `--text-muted` | #94a3b8 | Secondary text |
| `--accent` | #5eead4 | Accent highlights and active states |
| `--accent-soft` | rgba(94, 234, 212, 0.10) | Glows and soft borders |
| `--divider` | rgba(148, 163, 184, 0.20) | Section separators |

## Typography
- Headings: "Plus Jakarta Sans" 500-700 with tight tracking and uppercase labels.
- Body: "Inter" 400/500 with 1.65 line height for readability.
- Metadata: "JetBrains Mono" 400 for tech-leaning annotations.

## Grid And Layout
Desktop (>=1024px)
```
+--------------------------------------+
| Top Bar: name, nav, theme toggle     |
+--------------------------------------+
| Hero (2 columns)                     |
|   - Left: intro, role, CTA cluster   |
|   - Right: floating timeline cards   |
+-------------- Section Divider -------+
| Story: narrative with vertical spine |
+-------------- Section Divider -------+
| Projects: 2 column cards             |
+-------------- Section Divider -------+
| Skills: grouped pill clusters        |
+-------------- Section Divider -------+
| Experience: timeline capsules        |
+-------------- Section Divider -------+
| Contact: centered gradient panel     |
+--------------------------------------+
```

Tablet (768-1023px)
```
+----------------------------------+
| Collapsed nav, icon toggle       |
| Hero stacked, meta cards below   |
| Projects single column           |
| Skills horizontal clusters       |
| Experience stacked timeline      |
+----------------------------------+
```

Mobile (<768px)
```
+------------------------------+
| Floating nav toggle          |
| Hero text-first, CTA row     |
| Projects swipe-friendly      |
| Skills collapsible groups    |
| Experience accordions        |
+------------------------------+
```

## Component Mockups

### Hero
- Tall (~90vh) scene with eyebrow label "Ahmed Badr - Frontend Engineer".
- Headline spans three lines with an accent underline animating on load.
- Supporting paragraph trimmed to three sentences maximum.
- CTA cluster: primary "View Work" button and secondary "Start a Project" button.
- Secondary column stacks highlight cards for role, focus areas, and availability.

### Story Section
- Vertical timeline spine with glowing nodes.
- Rich narrative copy and an accent quote callout.
- Inline chips referencing guiding values such as Craftsmanship and Performance.

### Projects
- Each card includes title, summary, tech stack chips, status badge, and CTA links.
- Hover lifts the card, animates a gradient sweep, and mirrors state on focus.
- Scroll reveals alternate left/right for energy.

### Skills
- Grouped by theme (Core Frontend, Design & Experience, Architecture & Tooling, Collaboration).
- Pills pulse with a soft accent ring on hover/focus.

### Experience
- Timeline cards detail company, role, time frame, achievements, and tooling.
- Current role badge highlights with accent border.

### Contact
- Gradient panel with pitch, copy-to-clipboard email, quick social links, and phone number.
- Footer retains subdued typography plus keyboard-friendly skip links.

## Animation And Interaction Blueprint
- Page load: hero headline slides up from 16px offset (opacity 0 to 1) while the accent underline scales from 0 to 100 percent.
- Scroll reveals: Intersection Observer adds `.is-visible`; CSS transitions handle translate and fade.
- Project cards: hover lifts by roughly 12px, gradient sweeps across background, focus-visible mirrors hover.
- Timeline nodes: subtle pulse loop while visible.
- Theme toggle: rotates icon 180 degrees with quick scale snap.
- CTA buttons: primary button blooms its box shadow; secondary button animates border sweep.

## Accessibility And Performance Notes
- Maintain contrast ratios of at least 4.5:1; accent backgrounds switch text to deep navy.
- Honor `prefers-reduced-motion` by removing translations and leaving fade only.
- Use `content-visibility: auto` for heavier sections to improve first render.
- Lazy-load heavier imagery and provide intrinsic sizes when added.
- Keep keyboard order in sync with visual order and provide accent focus outlines.

## Deliverables
1. Updated Angular templates and SCSS using Tailwind plus custom tokens.
2. `RevealDirective` for Intersection Observer reveals.
3. Angular `heroIntro` trigger for hero load and CSS keyframes for timeline pulses.
4. Documentation (this file) outlining animation hooks and extension patterns.

## Animation Implementation Notes
- **RevealDirective (`src/app/directives/reveal.directive.ts`)**: Attach `appReveal` to any container and optionally set `[revealDelay]` in milliseconds. Variants available: `fade-up`, `fade-right`, `fade-left`, `scale-up`. The directive adds `will-reveal` and `reveal-*` classes; global CSS handles transitions and respects `prefers-reduced-motion`.
- **Hero intro (`HeaderComponent`)**: The hero uses the `heroIntro` Angular animation trigger to stagger `.hero-line` and `.hero-card` elements on initial load. Add `.hero-line` to any new element that should participate in the stagger.
- **Micro-interactions**: Cards use CSS hover and focus states for lift and glow. Ensure new interactive elements duplicate hover behaviour with `:focus-visible` selectors.
- **Timeline pulse**: Story milestones animate via the `pulse` keyframes in `summary.component.scss`. Wrap additional nodes in `.story__item` to inherit the effect; the media query disables pulses for reduced-motion users.
- **Button feedback**: Global `.btn` classes include translations and shadows. Extend these classes when creating new button variants to preserve motion curves.
- **Reduced motion**: Global styles clamp transition durations when users opt into reduced motion. Avoid inline overrides so the media query can short-circuit animations.
