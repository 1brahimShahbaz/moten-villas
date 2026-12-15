# Moten Villas — Website (Design Phase)

Frontend for the Moten Villas website. This phase covers design only: there is no CMS, backend or admin dashboard yet.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
# or a production build
npm run build && npm start
```

Images load from Unsplash and motenvillas.com, so you need an internet connection.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis smooth scroll.
Fonts are self-hosted through Fontsource: **Instrument Serif** for display type and **Inter Tight** for UI and body text.

## Pages

| Route | Notes |
|---|---|
| `/` | The cinematic journey in eight chapters: Exterior, Entrance, Expertise, Process (horizontal pinned), Craft, Services, Projects, Commission |
| `/about` | Statement, colour-field philosophy split, principles, Design/Construction twin halves, photos from motenvillas.com |
| `/services` | Six services as alternating editorial splits, with a sticky index strip |
| `/projects` | Category filters, gallery/list toggle, focus-on-hover gallery |
| `/projects/[slug]` | Full-bleed hero, facts table, editorial gallery, details, next-project link |
| `/process` | Six-stage timeline with a drawn progress line and a sticky stage counter |
| `/contact` | Inquiry form (front-end only), verified contact details, map placeholder |

## Where to edit

- `src/lib/content.ts` holds all copy. Each block is marked VERIFIED (taken from motenvillas.com), PROPOSED or PLACEHOLDER.
- `src/lib/images.ts` holds every image by key. Swap in Moten Villas photography here, in one place.
- `src/app/globals.css` holds the design tokens: colour, type and easing.

## Placeholders to replace before launch

- **Projects:** all eight are labelled *Demonstration*, with placeholder names, locations, years and plots.
- **Photography:** Unsplash images are art-direction stand-ins only. Two photos come from motenvillas.com.
- **Logo:** the existing PNG mark from motenvillas.com is used as-is. Supply an SVG for crisp rendering.
- **Phone number, office hours and form response time** are marked `[placeholder]`.
- **The inquiry form** shows a confirmation but doesn't send anything. Wire it up to an API route, a form service or a CRM.
- **The map** is a styled placeholder with a link to Google Maps.

## Adding the walkthrough video

The homepage hero is a pinned stage built for scroll-scrubbed video. See `src/lib/scroll-video.ts`.

**Option A (native video):** put the file in `public/video/` and set `HOME_WALKTHROUGH.src`. Encode it with a keyframe on every frame so seeking stays smooth:

```bash
ffmpeg -i walkthrough.mov -c:v libx264 -g 1 -crf 20 -an -movflags +faststart public/video/moten-walkthrough.mp4
```

**Option B (Scroll Craft or an image-sequence player):** leave `src` as `null`, mount the player inside `[data-scrollcraft-media]` in `CinematicHero.tsx`, and drive it from the `onProgress(progress)` callback. Lenis and ScrollTrigger already share GSAP's ticker, so a GSAP-based player stays in sync.

`HOME_WALKTHROUGH.lengthVh` sets how much scrolling the walkthrough spans (default 260vh).

## Motion

All motion is declarative and re-scanned on every route (`MotionProvider.tsx`):
`data-reveal`, `data-lines`, `data-reveal-mask`, `data-parallax="12"`, `data-scale-in`.
Everything respects `prefers-reduced-motion`: content is never hidden, the hero stage collapses to one screen, and page transitions are skipped.

### Reference sites and how they were used

| Reference | Used for |
|---|---|
| details.so: PDA (architecture) fullscreen nav | Menu where the other links dim on hover and a room preview image changes per link |
| details.so: Arboresens page transition | A dark veil with the destination's name between pages |
| osmo.supply: Animated grid overlay, page transition course, easing | Five-column curtain transition, plus the long `cubic-bezier(0.625,0.05,0,1)` in-out ease |
| osmo.supply: Number odometer | The rolling "17+" figure |
| osmo.supply: Step-by-step timeline | The `/process` timeline |
| annnimate.com: Image Handoff | A project card's photo grows into the project page hero |
| annnimate.com: Focus Tiles / osmo: Collage focus | Projects grid and lists recede around the hovered item |
| maxibestof.one: Scullion Architects | Colour-field split with an inset photograph (About) |
| maxibestof.one: Daniel Boddam | Twin-half Design / Construction panels (About) |
| maxibestof.one: PDA, Storey | Full-bleed hero restraint and spread-out minimal navigation |

smoothly.fedric.ooo couldn't be reached during the build, so nothing was taken from it.
Nothing was copied from paid libraries. Each effect is an original implementation of the idea.
