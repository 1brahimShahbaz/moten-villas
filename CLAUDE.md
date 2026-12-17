# CLAUDE.md — Moten Villas Website

> Handoff brief for Claude (or any developer) working on this codebase in VS Code.
> Read this file fully before making changes. Put it in the project root as `CLAUDE.md` so Claude Code loads it automatically.

---

## 1. What this project is

A **premium, design-first marketing website** for **Moten Villas**, a residential construction company in **Phase 6, DHA Karachi, Pakistan** (existing site: https://www.motenvillas.com).

The goal is a site that feels like an **award-winning architecture studio's digital experience**, not a typical construction-company template. The homepage is a **cinematic journey through a contemporary Pakistani villa**. It is built to receive a scroll-scrubbed walkthrough video later.

**Current phase: FRONTEND / DESIGN ONLY.**
Do **not** build a CMS, database, authentication, backend APIs or an admin dashboard unless explicitly asked.

---

## 2. Setup (do this first)

Requirements: **Node.js 20+**, npm.

```bash
# from the project root (folder containing package.json)
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build (also type-checks)
npm start            # serve the production build
npm run lint         # runs `tsc --noEmit` (type-check only, no ESLint configured)
```

Notes:
- Testing on a phone or another laptop: open `http://<this-PC's-IP>:3000` (the IP is printed as "Network" when `npm run dev` starts). `next.config.ts` `allowedDevOrigins` allows common local-network ranges; if your network uses a different range, add it there and restart the dev server, otherwise the page loads without JavaScript and only the first image shows. For realistic performance on a phone, test the production build (`npm run build && npm start`).
- Images load from `images.unsplash.com` and `www.motenvillas.com`, so **an internet connection is required** to see photography.
- Fonts are self-hosted via Fontsource npm packages (no Google Fonts request).
- `next.config.ts` sets `images.unoptimized: true` because images are pre-sized via Unsplash URL params (see `src/lib/images.ts`).
- Next.js may auto-edit `tsconfig.json` `include` on first build. That is expected.

**Setup checklist for Claude:**
1. Run `npm install`.
2. Run `npm run build` to confirm a clean build (16 static routes should generate).
3. Run `npm run dev` and open `/`, `/about`, `/services`, `/projects`, `/projects/demo-courtyard-house`, `/process`, `/contact`.
4. Report any build/type errors before changing anything else.

---

## 3. Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack) |
| UI | **React 19**, **TypeScript** (strict) |
| Styling | **Tailwind CSS v4** (CSS-first config via `@theme` in `globals.css`, no `tailwind.config.js`) |
| Motion | **GSAP 3** + **ScrollTrigger**, `@gsap/react` (`useGSAP`) |
| Smooth scroll | **Lenis** (driven by GSAP's ticker) |
| Icons | `lucide-react` (installed, lightly used) |
| Fonts | `@fontsource/instrument-serif` (display), `@fontsource-variable/inter-tight` (UI/body) |

Next.js 16 specifics to remember:
- Dynamic route `params` are a **Promise**: `const { slug } = await params;`.
- Pages are static. `/projects/[slug]` uses `generateStaticParams`.

Tailwind v4 specifics to remember:
- Utilities like `translate-*`, `scale-*` and `rotate-*` use the separate CSS properties `translate`, `scale` and `rotate`, not `transform`. **Do not combine a Tailwind translate class with GSAP `y`/`yPercent` on the same element.** Both will apply. Set initial transforms inline or with GSAP instead.

---

## 4. Project structure

```
src/
  app/
    layout.tsx            # Root: fonts/CSS, MotionProvider, SiteNav, SiteFooter, HoverCursor, PageTransition
    template.tsx          # Re-mounts per route; opacity-only fade (keep it opacity-only, see §7)
    globals.css           # Design tokens (@theme), base styles, component classes, reveal states
    page.tsx              # HOMEPAGE: 8 chapters
    about/page.tsx
    services/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    process/page.tsx
    contact/page.tsx
  components/
    home/
      Journey.tsx           # 01 Scroll-driven walk through a house (HyperFrames player) + side text
      ProcessJourney.tsx    # 02 Horizontal pinned 6-stage progression (desktop)
      FilmReel.tsx          # 03 "On film": header + <FilmShowcase>
      FilmShowcase.tsx      # Full-bleed DHA film (AmbientFilm) + reel strip, one plays at a time
      ServicesIndex.tsx     # 04 Typographic service register
      SelectedProjects.tsx  # 05 "Houses, lived in." (ProjectStory; grid fallback); exports <ProjectCard>
      ProjectStory.tsx      # Pinned story: window opens to full bleed, one screen of scroll per project
      HouseFinder.tsx       # 06 "Find your starting point": 5 questions → closest real houses (film + facts)
      JourneyRail.tsx       # Fixed chapter ticks (xl screens)
      # NOT MOUNTED (kept for reuse): CinematicHero, Entrance, Expertise, Craftsmanship
    layout/
      SiteNav.tsx           # Transparent-over-dark-hero → blurred paper bar; full-screen mobile menu
      SiteFooter.tsx        # Giant wordmark footer
      CommissionBand.tsx    # Closing CTA used on every page ("Your Vision. Our Commitment.")
    motion/
      MotionProvider.tsx    # Lenis + declarative data-attribute reveals (re-scanned per route)
      PageTransition.tsx    # Column-curtain + image-handoff page transitions
      SiteLoader.tsx        # Opening curtain on every full load; preloads page images, journey frames, film opening
      HoverCursor.tsx       # Contextual "View" cursor for [data-cursor]
      Odometer.tsx          # Rolling number ("17+")
    pages/PageHero.tsx      # Shared inner-page hero: variant "image" | "type"; `index` optional (bronze dot without it)
    about/ClientVoices.tsx       # Horizontal strip of YouTube testimonial shorts
    about/ScrollStatement.tsx    # About 01: large statement, words light up with scroll (--p drives opacity in CSS)
    about/PhilosophyStage.tsx    # About 02: sticky walnut stage, framed photo opens to full bleed, quote rises in
    projects/ProjectsIndex.tsx   # Filters + gallery/list toggle (client); gallery alternates full-width feature rows and 7/5 pairs
    projects/FilmIndex.tsx       # "Built, and filmed": player + list of YouTube house tours (client)
    process/ProcessTimeline.tsx  # Step-by-step timeline (client)
    contact/InquiryForm.tsx      # Front-end-only form (client)
    ui/
      Photo.tsx             # <Photo> and <ParallaxPhoto>
      Logo.tsx              # Uses the existing PNG mark from motenvillas.com
      ArrowLink.tsx         # line | solid | outline CTA links
      Eyebrow.tsx           # "02 ——— LABEL" section labels
      SplitLines.tsx        # Masked line-by-line headline reveal
      VideoEmbed.tsx        # Click-to-play YouTube facade (iframe loads only on play; optional controlled playing/onPlay)
      AmbientFilm.tsx       # Full-bleed muted autoplay film, Sound + Pause buttons, scroll-scrubbed opening
      YouTubeBackdrop.tsx   # Muted looping YouTube backdrop (hero placeholder)
  lib/
    content.ts              # ALL copy, nav, services, process, projects (single source of truth)
    images.ts               # ALL imagery by key + URL helpers
    videos.ts               # ALL YouTube videos by key + where each appears
    scroll-video.ts         # Old hero video seam (CinematicHero only, not mounted)
    ease.ts                 # ARCH_EASE: the 0.625,0.05,0,1 curve as a GSAP CustomEase (GSAP can't parse CSS cubic-bezier strings)
    journey.manifest.json   # GENERATED: frame count, fps, chapter frame ranges
public/journey/             # HyperFrames composition (index.html) + generated frames, manifest.js, lib/
scripts/build-journey.mjs   # Builds the journey frames from an extracted frame folder
```

Path alias: `@/*` → `src/*`.

---

## 5. Design system

### Creative direction
Architectural, minimalist, editorial, cinematic, premium, timeless. Think architecture publication, not corporate template.

**Never introduce:** generic 3-column card grids, rounded "card" containers, decorative gradients, glassmorphism, floating random elements, emoji, stock "construction worker" imagery, or animations that exist just to look impressive.

### Colour tokens (`globals.css` → `@theme`)
| Token | Hex | Use |
|---|---|---|
| `paper` | `#faf7f1` | Default page background |
| `ivory` | `#f4efe6` | Alternate light sections, text on dark |
| `sand` | `#e7dccb` | Warm light sections (Craft) |
| `stone` | `#cdbfa9` | Muted accents on dark |
| `taupe` | `#978a78` | Meta text, indices |
| `walnut` | `#5b4231` | Primary accent, About colour-field |
| `bronze` | `#a37b52` | Tiny accents only (dots, markers) |
| `ink` | `#1d1b18` | Body text |
| `charcoal` | `#26231f` | Dark sections (Process) |
| `soot` | `#121110` | Darkest: hero, projects, footer, CTA |

Use as Tailwind utilities: `bg-paper`, `text-walnut`, `border-ink/15`, etc.

### Typography
- **Display:** Instrument Serif via the `.display` class (tight leading `0.92`, tracking `-0.025em`). Italic `<em>` inside headlines is a signature move (e.g. "*The Way* You Live.").
- **UI/body:** Inter Tight (`font-sans`, default).
- `.eyebrow`: 11px uppercase, `0.22em` tracking, for labels/indices/meta.
- `.lede`: larger intro paragraphs.
- Headline sizes use `clamp()`, e.g. `text-[clamp(3rem,7vw,8rem)]`.

### Layout conventions
- Horizontal padding: `.frame` (uses `--gutter`, `clamp(1.25rem, 4vw, 4.5rem)`).
- 12-column grids with **asymmetric** spans/offsets (`md:col-span-7`, `md:col-start-9`, `md:mt-40`).
- Generous vertical rhythm: sections are typically `py-28 md:py-44`.
- Section pattern: `<Eyebrow index="0X">Label</Eyebrow>` + large serif headline + supporting copy.
- Hairline dividers: `border-ink/15` (light) or `border-ivory/10–15` (dark).

### Other CSS helpers
`.photo` (image frame with warm tonal overlay), `.grain` (film grain), `.link-line` (animated underline), `.placeholder-flag` (dashed "placeholder" badge), `.focus-tiles` / `.focus-list` (dim siblings on hover).

---

## 6. Content and images (where to edit)

### `src/lib/content.ts`
All copy lives here, tagged with its source:
- **VERIFIED:** taken from motenvillas.com (address, email, WhatsApp, socials, "17+ years", tagline "Concrete plans for your home", services and expertise themes).
- **PROPOSED:** new copy written for this design. Needs client sign-off.
- **PLACEHOLDER:** must be replaced before launch.

Verified company facts:
- Address: 43c, Office 302, Lane 12, Bukhari Commercial Area, Phase 6, DHA, Karachi 75500
- Email: motendevelopers@gmail.com
- WhatsApp: +92 320 8271406
- Socials: Instagram/Facebook `motendevelopers`, YouTube `@motendevelopers9848`
- "Over 17 years of experience"; capabilities: infrastructure, interior design, value engineering, project management; residential, commercial and corporate spaces.

**Rule: never invent statistics, completed projects, testimonials, awards, certifications or client names.** Use clearly labelled placeholders instead.

### `src/lib/images.ts`
Every image is referenced **by key** (e.g. `"heroDusk"`, `"stairCurve"`). To swap photography, change the `src` for that key in this one file.
- `source: "unsplash"`: free-licence **art-direction stand-ins**, not Moten Villas work. `sized()`/`srcSet()` append Unsplash resize params.
- `source: "moten"`: photos published on motenvillas.com (`motenCorner`, `motenStreet`).
- `source: "local"`: put files in `/public/images/...` and set `src: "/images/x.jpg"`.

Use `<Photo image="key" sizes="…" />` or `<ParallaxPhoto image="key" strength={12} />`. Don't use raw `<img>` for content imagery.

### `src/lib/videos.ts`
Every video is a key into `videos`, like images. All entries are **VERIFIED**: published on the Moten Villas YouTube channel (`@motendevelopers9848`).
- `kind: "film"` is 16:9 long-form; `kind: "short"` is a 9:16 YouTube Short.
- `sourceTitle` is the published title. `title`/`meta` are cleaned versions that only restate facts from that title (plot size, phase, build time, names and roles). Don't add facts that aren't in the published title.
- Testimonial shorts carry `person` (name and role exactly as published). These are real, client-published testimonials, so they don't break the no-invented-testimonials rule.
- Placement lists at the bottom of the file: `homeFilm` (`feature` + `reels`), `projectFilms`, `testimonialFilms`, `interiorFilms`. Each demo project's `film` in `content.ts` is a **placeholder** film.
- Render with `<VideoEmbed video="key" />`. It shows the thumbnail and loads the `youtube-nocookie.com` iframe only when pressed. Don't embed raw YouTube iframes.

---

## 7. Motion system (important)

### Global (`MotionProvider.tsx`)
- Lenis smooth scroll runs on GSAP's ticker. `lenis.on("scroll", ScrollTrigger.update)`. Lenis is exposed as `window.__lenis`.
- On every route change, it scrolls to top, honours `#hash` targets (offset ~96px), and **re-scans** these declarative attributes:

| Attribute | Effect |
|---|---|
| `data-reveal` | fade + rise on enter (`data-delay="0.3"` optional) |
| `data-lines` | masked line-by-line reveal (rendered by `<SplitLines>`) |
| `data-reveal-mask` | clip-path wipe (images) |
| `data-parallax="12"` | scrubbed vertical drift (use `<ParallaxPhoto>`, which over-sizes the image) |
| `data-scale-in` | image settles from scale 1.14 → 1 while in view |

- Hidden initial states only apply when `html.js-motion` is set (JS on + motion allowed), so **content is never hidden without JS or with reduced motion.**

### Page transitions (`PageTransition.tsx`)
- Intercepts internal `<a>` clicks in the **window capture phase** (before `next/link`'s handler), then calls `router.push`.
- Default: a **5-column curtain** in soot with the destination name (ease `cubic-bezier(0.625,0.05,0,1)`).
- Links with **`data-handoff`** (project cards, "Next project") grow their own image to full-screen and hand off to the next page's hero.
- Same-page/hash links, external links, `target="_blank"`, modifier-clicks and reduced motion are not intercepted.
- The curtain columns get their off-screen offset from GSAP only. Don't add an inline `transform` to `[data-col]`: it stacks with `yPercent` and the curtain never covers the screen (the label then shows over the old page).
- **Keep `template.tsx` opacity-only.** A transform on an ancestor breaks GSAP pinning (`position: fixed`).

### Site loader (`SiteLoader.tsx`)
- Shown on every full page load (not on in-site navigation); hidden without JS (`<noscript>` style in `layout.tsx`). The mark/wordmark animation is CSS (`.mv-loader-*` in `globals.css`) so it starts before hydration.
- Preloads every `<img>` on the page (same src/srcset/sizes, so lazy images later hit the cache), the first 24 journey frames (`window.__journeyFetched`, counted in `public/journey/index.html`) and the opening of the `AmbientFilm` (it mounts on `mv:preload-film`, plays muted off screen until it is buffered, pauses, and fires `mv:film-ready`).
- Real progress bar and status line; at least `MIN_MS` (1.9 s), at most `MAX_MS` (9 s). Exit: soot columns lift (same gesture as page transitions), then `mv:loaded` and a `ScrollTrigger.refresh()`. `html:has(.mv-loader)` locks scroll but keeps the scrollbar gutter so pinned sections don't measure a wider page. Debug: `window.__mvLoaderPending`.

### Section-level GSAP
- `Journey`: a sticky full-screen stage (`-mb-[100svh]` so the text scrolls over it, no GSAP pin) holding `<hyperframes-player>`. One ScrollTrigger maps scroll to a frame position, room by room: each room owns the span while its text block crosses the middle of the viewport. Side panels slide in from alternating sides with their own scrubbed timelines. See Section 9.
- `AmbientFilm` (homepage "On film"): opens from a 9%-inset, softly rounded window to full bleed as it scrolls in (`--v` 0 → 1, scrubbed), picture settles 0.82 → 1. It mounts the youtube-nocookie iframe near the viewport, plays muted while ≥35% visible and pauses otherwise. It is controlled over the IFrame Player API with postMessage (`ytCommand` in `videos.ts`, `enablejsapi=1`), so no YouTube script loads on the page. The poster covers YouTube's title and pause overlays. Sound turns on only from a click. Playing a reel pauses it. Reduced motion or data saver: no autoplay, a Play button instead. The poster lifts 2.2 s after the first real play; that timer must not be cancelled by a later state change, or the poster sticks over a playing film.
- `FilmShowcase` reels: pinned row that travels sideways with the scroll (`distance × 1.6` of scroll, progress line). Reduced motion: swipeable snap strip with arrow buttons.
- `ProjectStory` (homepage 05): a tall track (`(n + 1.9) × 100svh`) with a sticky stage. The headline sits over an inset window that opens to full bleed over `OPEN` (0.9 screens); then each project owns one screen: photo cross-fade (1.08 → 1), text rising in at the bottom left, and an index on the right that fills and jumps on click. Active state is set as `data-on` attributes from one ScrollTrigger; transitions are CSS. Reduced motion renders the old asymmetric grid. The stage has `data-rail-hide`, which hides `JourneyRail` while it is on screen.
- About `ScrollStatement` (01): one scrubbed tween sets `--p` on the paragraph; `.mv-words[data-lit] .mv-word` in `globals.css` derives each word's opacity. `data-lit` is only set inside the reduced-motion guard.
- About `PhilosophyStage` (02): `2.6 × 100svh` track, sticky stage, one scrubbed timeline (frame `inset(48% 30% 8% 30%)` → full bleed, headline lifts, quote lines and notes rise in). Reduced motion or before hydration: static walnut section.
- **Components that swap in a motion version after hydration** (`ProjectStory`, `PhilosophyStage`) mount after MotionProvider's reveal scan, so any `data-reveal` inside them (e.g. `Eyebrow`) stays hidden. They `gsap.set` those to visible themselves; do the same in any new component like this.
- `ProcessJourney`: horizontal scroll pinned on `min-width:1024px`. Vertical stack on smaller screens or reduced motion.
- `ProcessTimeline`: drawn progress line + sticky stage counter.
- Always wrap GSAP in `useGSAP` with `gsap.matchMedia()` and a `(prefers-reduced-motion: no-preference)` condition. Revert on cleanup.

### Reduced motion
Must always work: no hidden content, the journey shows its poster with the room text scrolling normally (no player is loaded), no transitions intercepted, CSS animations neutralised in `globals.css`. **Test this after any motion change.**

---

## 8. Homepage chapters (`src/app/page.tsx`)

| # | id | Component | Background |
|---|---|---|---|
| 01 | `journey` | `Journey` (10 rooms, `journey-<room>` ids) | soot (dark, `data-hero-dark`) |
| 02 | `process` | `ProcessJourney` | charcoal |
| 03 | `film` | `FilmReel` | charcoal |
| 04 | `services` | `ServicesIndex` | paper |
| 05 | `projects` | `SelectedProjects` → `ProjectStory` (pinned story) | soot |
| 06 | `start` | `HouseFinder` (questions + suggested starting points) | paper |
| — | `commission` | `CommissionBand` | photo + soot |

Journey copy lives in `content.ts` (`journeyIntro`, `journeyRooms`). Room ids must match the chapter ids in `scripts/build-journey.mjs`, in the same order.

`chapters` in `content.ts` drives `JourneyRail`. Keep ids in sync if sections change.

`SiteNav` turns ivory/transparent over any element with **`data-hero-dark`**. Add that attribute to any new dark full-bleed hero.

---

## 9. Homepage journey: HyperFrames frame sequence

The homepage opens with one continuous walk through a house, played by **HyperFrames** (`@hyperframes/player`, HeyGen's open-source HTML-to-video framework, https://github.com/heygen-com/hyperframes).

**How it fits together**
1. `public/journey/index.html` is a HyperFrames composition: a paused GSAP timeline whose single tween maps time → frame position and draws that frame on a canvas. Neighbouring frames cross-fade only in a narrow window around the midpoint, so a paused scroll always shows one sharp frame. Frames load coarse-to-fine, with on-demand loads near the playhead. `?set=d` is 1920×1080 landscape; `?set=m` is a 608×1080 portrait centre crop, chosen by `Journey.tsx` on portrait screens.
2. `Journey.tsx` mounts `<hyperframes-player>` (muted, no controls, no loading card) in a sticky stage. The playhead eases toward the scroll target (`EASE`) and calls `player.seek(t)` at most once per animation frame. Each room is `min-h-[230svh]` (arrival: one screen + `140svh`); change these to make the walk faster or slower.

**Smoothness rules (measured: ~60 fps steady in headless Chrome, 0 dropped frames on phone size)**
- The composition fetches every frame's bytes early but **decodes only a window around the playhead** with `createImageBitmap` (off the main thread), further ahead in the direction of travel, and closes bitmaps far away. Never go back to drawing `<img>` elements: decoding a 1920×1080 WebP inside `drawImage` caused ~22% dropped frames.
- It redraws only when the picture changes, and never cross-fades across a cut (`cuts` in the manifest).
- The room label is updated through refs, not React state, so room changes don't re-render the journey.
- `JourneyRail` is hidden over the journey: its `mix-blend-difference` layer over moving frames cost frames.
- To check: drive headless Chrome over CDP, `__lenis.scrollTo(end, { duration: 30 })`, record `requestAnimationFrame` intervals. The composition exposes `window.__journeyStats` (`misses` = frames drawn before decode).
3. Because every pixel is a function of timeline time, the same composition can be rendered to MP4 with the HyperFrames CLI (`npx hyperframes render` in `public/journey/`), e.g. for social or a mobile fallback.
4. GSAP and the HyperFrames runtime are self-hosted in `public/journey/lib/` (copied by the build script), so nothing loads from a CDN.

**Rebuilding the frames (new or real footage)**
```bash
# pick shots per room in scripts/build-journey.mjs (CHAPTERS, in source-video seconds), then
node scripts/build-journey.mjs --video "D:/Websites/MV/Frames video/new sample video.mp4" --offset 0
node scripts/build-journey.mjs --encode-only   # re-encode the WebP sets from the saved masters (e.g. after changing quality)
```
The script decodes each chosen shot straight from the video and **enhances** it: a crop that leaves out the burned-in logo in the top-right corner (`crop=1092:614:0:53`), temporal denoise (`hqdn3d`, warmed up on the 6 frames before the shot), non-local-means denoise (`nlmeans`) for compression blotches, strong deblocking, Lanczos upscale to 1920×1080, contrast-adaptive sharpening (`cas`) plus a light unsharp mask, and a touch of contrast/saturation. WebP quality is 70 (desktop) / 74 (phone): at 100% it looks the same as 80 and is ~30% smaller. It keeps every 3rd frame, trims frames next to cuts, saves the enhanced masters as JPEGs (`--masters`, default `journey-enhanced/` next to the video), and writes `public/journey/frames/{d,m}/####.webp`, `manifest.js`, `poster.webp` and `src/lib/journey.manifest.json`. With real high-resolution footage, drop the upscale and lower the sharpening. Shot times came from ffmpeg scene detection (`select='gt(scene,0.25)'`). Avoid shots with burned-in social icons.

**Current asset: Moten Villas' own house film** (`D:/Websites/MV/Frames video/new sample video.mp4`, 1280×720, 24 fps, ~1.2 Mbps, 97 shots of ~2 s). The web sequence uses 454 frames from 29 shots (≈23 MB desktop, ≈9.8 MB phone); masters are in `journey-enhanced-moten/` next to the video. Left out on purpose: the founder's walk-through (shots 89–95, **no person may appear in the journey**), the logo title cards and the split screens; every kept frame was checked by eye. The film is brighter than the old sample, so `Journey.tsx` adds a light overall dim (10% desktop, 35% phones) and equal side scrims for legible text. The earlier third-party sample (`sample video.mp4`, GreenStone) is no longer used.

---

## 10. Placeholders to replace before launch

- [ ] **Projects:** all 8 in `content.ts` are invented stand-ins (names, locations, summaries), now shown **without** a "Demonstration" label. Year, plot and status are omitted and hidden when empty. Shared detail copy is `projectDetails` (PROPOSED).
> **Note (Dec 2026):** at the client's request, visible placeholder badges and notices were removed from the site. The items below are still placeholders in the data, but **nothing on screen marks them any more**, so track them here.

- [x] **Homepage journey footage:** now built from Moten Villas' own house film (Section 9). If higher-resolution source footage exists, rebuild from it with less sharpening.
- [ ] **Project films:** each demo project shows a channel film. Swap `film` in `content.ts` once real projects and their films are matched.
- [ ] **Photography:** replace Unsplash stand-ins with real Moten Villas photography (`images.ts`).
- [ ] **Logo:** currently the PNG mark hot-linked from motenvillas.com (`Logo.tsx` → `MARK_SRC`). Get an **SVG** from the client and store it locally.
- [ ] **Office phone and hours** (`company.phone`, `company.hours`) are `null` and hidden on /contact until supplied.
- [ ] **Inquiry form backend:** `InquiryForm` currently composes the inquiry and opens it in WhatsApp (verified number) with an email fallback. Replace with a Route Handler, form service or CRM, with validation and spam protection.
- [x] **Map:** keyless Google Maps embed of the verified address on /contact (muted to the palette, full colour on hover).
- [ ] **House finder budget tiers** (`finder` in `content.ts`): "Essential / Comfortable / Premium / Signature" have no figures and each house's tier is estimated from plot size. Replace with real PKR bands and per-house tiers from Moten Villas. Starting points themselves are real channel houses (facts from published titles).
- [ ] **Proposed copy** (headlines, philosophy, process descriptions) needs client approval.
- [ ] SEO: per-page metadata exists but is basic. Add OG images, `sitemap.ts` and `robots.ts`.

---

## 11. Reference sites (the design language follows these)

| Reference | Applied as |
|---|---|
| details.so: PDA fullscreen navigation | Mobile/tablet menu: dim siblings on hover + room preview image per link |
| details.so: Arboresens page transition | Dark veil with destination title |
| osmo.supply: Animated grid overlay, easings, Number Odometer, Step-by-step Timeline | Column curtain, `0.625,0.05,0,1` ease, "17+" odometer, `/process` timeline |
| annnimate.com: Image Handoff, Focus Tiles | Card-to-hero image handoff, dimming siblings in project grids |
| maxibestof.one: Scullion Architects, Daniel Boddam, PDA, Storey | Colour-field split, twin halves (About), restrained full-bleed heroes |

Osmo and Annnimate are paid libraries. **No code was copied.** All effects are original implementations. If the user connects the **details.so MCP** (`https://api.details.so/mcp`, needs a paid Details plan) or the **Annnimate MCP**, use them for inspiration and reference. Adapt rather than paste wholesale, and keep the established design language.

---

## 12. Working rules for Claude

1. **Design quality comes first.** Every viewport should look deliberately art-directed. Prefer asymmetry, whitespace and large type over adding more elements.
2. **Reuse the system:** `Eyebrow`, `SplitLines`, `Photo`/`ParallaxPhoto`, `ArrowLink`, `PageHero`, `CommissionBand`, colour tokens, `.display`/`.eyebrow`. Don't add ad-hoc colours or fonts.
3. **All copy goes in `content.ts`, all images in `images.ts`.** Avoid hard-coding new content in components where practical.
4. **No invented facts.** Mark unknowns as placeholders.
5. **Motion needs a purpose,** must respect reduced motion, and must clean up (`useGSAP`/`gsap.context`/`matchMedia`).
6. **Mobile is not an afterthought.** Check at 390px, 834px, 1440px and 1920px.
7. **Accessibility:** keep the skip link, semantic landmarks, `aria-*` on menu/tabs, focus-visible outlines, alt text from `images.ts`, and sufficient contrast on dark overlays.
8. **Performance:** prefer CSS transitions for simple hovers, give `<Photo>` accurate `sizes`, use `priority` only on above-the-fold images, and don't add heavy libraries without reason.
9. **Don't build the backend, CMS or admin yet** unless asked.
10. Run `npm run build` before declaring work done. It must pass with zero type errors.

---

## 13. Known limitations and next steps

- The visual QA during the build used stand-in blocks instead of real photos, so **check real-image crops and focal points** and adjust `focus` in `images.ts` where needed.
- The hash scroll after page transitions uses a ~1.1s delay (`MotionProvider`). Tune if it feels slow.
- `HoverCursor` can remain visible during the image handoff. Hide it while a transition is running if needed.
- No ESLint/Prettier config yet. Add if the team wants it.
- Suggested next tasks, in order:
  1. Real photography + SVG logo.
  2. Integrate the walkthrough video (Section 9).
  3. Real project data (possibly MDX or a headless CMS in the next phase).
  4. Inquiry form backend (Route Handler + email/WhatsApp notification).
  5. SEO (OG images, sitemap, structured data for `LocalBusiness`/`HomeAndConstructionBusiness`).
  6. Lighthouse pass (performance, accessibility, best practices, SEO).
