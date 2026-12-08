# Homepage card videos

Remotion project for the looping hover videos on homepage project cards. Each
composition is 600×800 (Padel, Services: 600×600 square cards) and renders at 1.5×; the cover image is frame 0,
so the card's still and its video line up when hover starts.

| Composition | Card | Source images |
| --- | --- | --- |
| `Inspection` | Enterprise quality inspection software… | `public/screens/*.jpg` (raw app screens, 738×1600) |
| `Driving` | AI-powered driving test practice app… | `public/driving/*.webp` (finished mockups, 1200×1376) |
| `Zehenify` | Mental health practice management software… | `public/zehenify/` (doctor mockup + 4 desktop screens) |
| `Padel` | Online marketplace for buying and selling padel rackets | `public/padel/` (court mockup, shelf photo, website hero) |
| `Services` | On-demand services marketplace connecting skilled women… | `public/services/gigs.webp` (single mockup) |
| `Mvp` | Homepage banner, "From Idea to MVP" (1280×720, 12 s) | none (drawn in code) |
| `Automation` | Homepage banner, "AI Solutions & Automations" (1280×720, 12 s) | none (drawn in code) |

- `Inspection`: columns of phones on a tilted plane. `COLUMNS` in `src/Inspection.tsx`
  sets the screens. Keep 2 per column, which keeps the loop seamless.
- `Driving`: the mockups slide up over each other with a slow push-in. `SHOTS` in
  `src/Driving.tsx` sets order, zoom and framing.
- `Zehenify` (10 s): the doctor mockup pushes into its laptop, a browser window grows out
  of it and tours the app (`SCREENS` in `src/Zehenify.tsx`: each pans `from` → `to`), then
  the doctor slides back up. `LAPTOP` is the laptop screen's position in the doctor image.
- `Padel` (8 s, square): court mockup push-in → shelf tilt with pop-up listing tags
  (`TAGS` in `src/Padel.tsx`, positioned in shelf-photo pixels) → website hero pan → court.
- `Services` (6 s, square): one mockup with a slow breathing zoom/float and a light sheen
- `Mvp` (12 s, 16:9): an app window is sketched, designed, built and launched while a timeline runs Week 01 → 12; poster is frame 300
- `Automation` (12 s, 16:9): inputs (email, form, sheet, invoice, chat) pulse through an AI agent node into actions that light up; eight pulses per loop on a 360-frame cycle, so it loops seamlessly; poster is frame 120
  across the phone screen. `BG` is the mockup's backdrop colour, used to fill the sides.

```bash
cd video/cards
npm install
npm run studio            # live preview
npm run build:inspection  # -> public/sites/infeniti/projects/quality-inspection.{mp4,jpg}
npm run build:driving     # -> public/sites/infeniti/projects/driving-practice.{mp4,jpg}
npm run build:zehenify    # -> public/sites/infeniti/projects/mental-health.{mp4,jpg}
npm run build:padel       # -> public/sites/infeniti/projects/padel-marketplace.{mp4,jpg}
npm run build:services    # -> public/sites/infeniti/projects/services-marketplace.{mp4,jpg}
npm run build:mvp         # -> public/sites/infeniti/banner/idea-to-mvp.{mp4,jpg}
npm run build:automation  # -> public/sites/infeniti/banner/ai-automation.{mp4,jpg}
```

Cards point at these files via `media` in `src/components/sites/cuberto/content.ts`.
This folder is excluded from the Next.js app's typecheck and lint.
