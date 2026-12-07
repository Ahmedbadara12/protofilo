# Protofilo

An Angular single-page portfolio for Ahmed Badr, front-end developer. Dark, sectioned landing page with a sticky top bar, scroll reveals and a project grid.

This is the earlier Angular version of the portfolio. The current static one lives in [protofilo-Updated](https://github.com/Ahmedbadara12/protofilo-Updated).

## What it does

One page with six anchored sections and a top bar that tracks which section is in view:

- **Home** — hero with animated intro lines, role, calls to action and highlight cards
- **Story** — career milestones and an expertise list
- **Projects** — cards with title, description, stack tags and links
- **Skills** — grouped skill clusters
- **Experience** — timeline of roles with achievements and tools
- **Contact** — copy-email button plus LinkedIn and GitHub links

Navigation is anchor-based rather than routed: `src/app/app.routes.ts` is empty and the top bar scrolls to section ids. Below the desktop breakpoint the nav collapses into a slide-in drawer. A skip link and a light/dark theme are wired in; the theme starts dark, follows the saved `preferred-theme` value in `localStorage`, and otherwise falls back to the OS `prefers-color-scheme`.

Section content (milestones, projects, skills, experience) is typed data in the component files, so editing copy means editing those arrays.

## Stack

| Layer | Version |
| --- | --- |
| Angular (standalone components) | 17.3 |
| TypeScript | 5.4 |
| Tailwind CSS | 3.4 with PostCSS and Autoprefixer |
| Angular Animations | 17.3 (staggered hero intro) |
| Angular Material / CDK | 17.3 installed, not used in the templates |
| Scroll reveal | custom `appReveal` directive with `IntersectionObserver` |
| Tests | Karma + Jasmine 5.1 (configured, no spec files written yet) |

## Features

- Standalone components throughout, with a shared reveal directive that supports `fade-up`, `fade-right`, `fade-left` and `scale-up` plus a per-element delay
- Sticky top bar with active-section highlighting driven by a scroll listener, and a mobile drawer with a backdrop
- Fluid typography scale built from `clamp()` tokens, defined as CSS custom properties in `src/styles.scss`
- Light and dark palettes behind a `dark` class on the document element
- Keyboard focus styles, `aria-*` attributes on nav and menu controls, and a skip-to-content link
- Contact section copies the email address to the clipboard and confirms for a moment

## Run locally

```sh
npm install
npm start          # ng serve, http://localhost:4200
npm run build      # production build into dist/
npm test           # Karma + Jasmine
```

No backend and no API keys are needed; everything renders from local data.

## Structure

```
src/
  index.html                     shell page, Google Fonts and Material Icons
  styles.scss                    Tailwind layers, design tokens, light and dark palettes
  app/
    app.component.ts/.html/.scss page shell: top bar, section order, mobile drawer, theme
    app.routes.ts                empty; navigation is anchor-based
    components/
      header/                    hero
      summary/                   story, milestones, expertise
      projects/                  project cards
      skills/                    grouped skills
      experience/                experience timeline
      contact/                   copy email, social links
    directives/reveal.directive.ts  IntersectionObserver scroll reveal
docs/redesign-concept.md         design brief: palette, typography, layout, animation notes
```

## Notes

- `docs/redesign-concept.md` is a design brief, not a description of what shipped. Its palette (cyan accents on `#060b17`) differs from the implemented one (purple accents on `#0d071f` in `src/styles.scss`).
- The `aos` package is listed in `package.json` but nothing imports it; the reveal animations come from the custom directive and Angular animations.
- Angular Material and CDK are installed for their typography and theme setup, but no Material components appear in the templates.
- `npm test` runs the Karma configuration; there are no `.spec.ts` files in `src` yet, so it has nothing to run.
- No live deployment URL is recorded in this repository, and there are no screenshots.
