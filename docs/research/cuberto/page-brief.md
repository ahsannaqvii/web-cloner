# cuberto.com reference clone

| Source                                                                                                            | Local              | Files                                                                         |
| ----------------------------------------------------------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| https://cuberto.com/                                                                                              | `/`                | `src/app/page.tsx`, `src/components/sites/cuberto/*`                          |
| https://cuberto.com/about/                                                                                        | `/about`           | `src/app/about/page.tsx`, `src/components/sites/cuberto/about/*`              |
| https://cuberto.com/projects/                                                                                     | `/projects`        | `src/app/projects/page.tsx`, `src/components/sites/cuberto/projects/*`        |
| https://cuberto.com/projects/<slug>/ (22 case studies)                                                            | `/projects/<slug>` | `src/app/projects/[slug]/page.tsx`, `src/components/sites/cuberto/cases/*`    |
| https://cuberto.com/services/<slug>/ (product-design, web-design-development, ux-ui-design, creative-development) | `/services/<slug>` | `src/app/services/[slug]/page.tsx`, `src/components/sites/cuberto/services/*` |

The clone is the whole site, served from the root. The earlier Infeniti homepage was removed on 2026-11-30 and is still in the git history. Pages set `noindex`.

The root layout (`src/app/layout.tsx`) loads Suisse Intl, sets the metadata, wraps every page in `page.module.css` and mounts the page transition.

Shared across pages (`src/components/sites/cuberto/`):

- Navbar: marks the current page with an underline.
- Cursor: includes a `data-cursor="next"` long-arrow mode.
- `Footer.tsx`: the Outro section and the footer.
- `SplitReveal` / `InView`: scroll reveals.
- `ui.tsx`: `CtaButton`, which has an `xs` size and an icon slot. Its `SmartLink` navigates client-side for local routes and opens cuberto.com in a new tab otherwise.

`ROUTES` in `content.ts` lists the paths that have a local clone. Every other link points to the live site.

## Content and assets

All text is Cuberto's real copy:

- `content.ts` for the homepage.
- `about/content.ts` for the About page.

Every asset was downloaded from cuberto.com.

`public/sites/cuberto/` holds the homepage assets:

- Showreel video.
- 5 feature backgrounds.
- 12 client logos.
- 10 project covers and their hover videos.
- 5 testimonial logos.
- 3 blog thumbnails.
- The outro background.
- The Suisse Intl regular and medium web fonts.

The About page's Cuberto photos, video and partner logos have been removed. It now uses six
team and office photos from infeniti.io in `public/sites/infeniti/about/` (single resolution).

- The long-arrow cursor icon, from `/assets/sprites/svgsprites.svg`, inlined in `Cursor.tsx`.

No dummy content was needed.

**Licensing:** Suisse Intl and all media belong to Cuberto. They are fine for local study but must not be deployed or published.

## Infeniti content migration

The site's structure is Cuberto's. Its content is being moved over from infeniti.io one step at a time; images are swapped in a later round.

**Step 1 (2026-12-01): homepage text, navbar and footer.** Copy is from the live infeniti.io homepage, and the stats were checked on screen.

Changed:

- **Data:** `content.ts` now has `INFENITI`, `CALENDLY` and a `home` object holding the homepage copy.
- **Navbar:** Services ▾ lists Infeniti's 5 services. The links are Projects → `/projects`, About → `/about` and Careers → infeniti.io, and the button is Contact Now.
- **Homepage text:**
  - The tophead reads "Software Built Around Your Business".
  - The overview becomes "About Infeniti".
  - The feature cards are Infeniti's 4 offerings, without Explore buttons.
  - The logo grid heading is "Trusted by Leading Clients".
  - "Why Infeniti" has the 85+/40+/05/08/08+ tiles.
- **Testimonials:** Infeniti's 5 client quotes, each signed with name and role instead of a company logo. Roles are verbatim from infeniti.io.
- **FAQ:** the 6 questions from infeniti.io/service (verbatim), plus "What services does Infeniti provide?" (answer written from the site's service copy) and the earlier "Can you help launch an MVP quickly?" entry, kept unchanged.
- **Logo:** the navbar shows Infeniti's logo (`public/sites/infeniti/`, trimmed from the files in commit `9dbce2d`): dark lettering normally, white lettering over the black service-page intros.
- **Client logos:** the 9 logos on infeniti.io (the site's counter says 40+ clients). The originals are white, so `scripts/infeniti-client-logos.mjs` makes black versions; the grid is 3 columns on desktop.
- **Selected work captions:** five cards remain (the other five were removed at the user's request); their text changed, to Infeniti's five keyword-focused captions (Artic Audit, Routify, Zehenify, Padel Bazaar, FindHer, in that order). Images, videos, layout and links are still Cuberto's (user decision).
- **Removed:** the Insights (blog) section, along with its posts and images.
- **Footer:** Contact Now and Book A Consultation pills; Home, About, Projects, Services, Careers and Contact links; the Infeniti privacy policy, © 2026 Infeniti; and Facebook, LinkedIn and Instagram.
- **Browser tab:** `/` is titled "Infeniti - Building Software Around Your Business".

Kept as Cuberto for now:

- every image and video
- the video card text
- the closing "Have a product to build or rethink?" block and its "Get in touch" button
- the "Selected work" heading, images, videos, links and "View all projects" button
- the "Trusted by our clients" heading

Other pages keep their Cuberto body content and outro but show the Infeniti navbar and footer. **Internal links (user decision, 2026-12-01):** prefer built pages over infeniti.io, even when the match is approximate.

- The Services menu maps Infeniti's names to local pages: Web and Application Development → web-design-development, Custom SaaS → product-design, AI Solutions and Custom AI → creative-development, MVP → ux-ui-design. The footer's Services link opens product-design.
- **Contact page (`/contact`):** cuberto.com/contacts' layout (`contact/*`) with infeniti.io/contact's heading, intro and fields (first name, last name, email, phone, country, message; all required). Its "Service" field is shown as chips of the five services. Cuberto's budget chips and reCAPTCHA note are left out. Every Contact and "Get in touch" button opens this page.
- **Forms send nothing yet.** Submitting opens a "Not sent" message offering the Calendly call. The shared pieces are in `forms.tsx`.
- Still external: Careers, Privacy Policy, Calendly and the social links.

**Step 2 (2026-12-02): `/about`.** Text from infeniti.io/about; images and video unchanged. Copy lives in `about/content.ts`; testimonials come from `content.ts`.

- Title, lead line, "About Infeniti", the three pillars, counters (40+ clients, 85+ projects, 08 years; the About timeline starts in 2023, so "08 years" needs the user's confirmation).
- The Awwwards section now holds the CEO's and CTO's messages. The partner logo wall was removed (user decision).
- Feedback carousel: the 5 testimonials. "How We Build" replaces Benefits; the 2023–2026 timeline replaces the history text.
- The outro is unchanged. "Business Understand & Workflows" on the live site was written as "Understanding".

## Service pages (`/services/<slug>`)

The four pages share one template:

1. Intro
2. Bento
3. Overview: tiles, on three of the four pages
4. Logo reel
5. Stacked "Selected work"
6. Quick contact form
7. Feature list
8. Overview timelines (three pages)
9. Summary list
10. "Why Cuberto" tiles
11. Testimonials
12. FAQ
13. Outro

Brand Identity (`/services/brand-identity/`) was not requested, and its links still go to cuberto.com.

How the pages are built:

- `scripts/cuberto-services.py` (since removed) parsed the pages into `services/services.json` (also removed; the pages now use Infeniti content) and saved their images to `public/sites/cuberto/services/`.
- `services/ServicePage.tsx` renders the data.

Homepage components reused, now configurable:

- `Features`: optional header and items.
- `LogoReel` and `Testimonials`, now exported from `Middle.tsx`.
- `Faq`, now exported from `Bottom.tsx`.
- `Outro`: custom heading and text.

Other reused parts:

- From the About page: `SummaryList` (`about/parts.tsx`).
- From the case studies: `Overview`, now with tile icons, titles, `-lg`, `<small>`, descriptions and the note.

New sections:

- **Intro:** black, background image fading in, title, text and a Get in touch button.
- **Bento:** a 3-column grid; tiles scale from 0.8 with a 0.2s stagger.
- **Stacked:** cards stick at 15vh on desktop. Each card except the last scales 1→0.9 and its box fades 1→0.5, from when its natural top reaches 15% of the viewport until its natural bottom leaves the top. The header fades over 15vh once it sticks. Sampled values match the source to three decimals.
- **QuickContact:** underline inputs with the source's wave mask, a required marker, attachments with the 25 MB / 10-file limits, and Submit enabled only when the form is valid.
  - The source posts to Cuberto's API with reCAPTCHA. This copy sends nothing; submitting opens the source-style message overlay saying the form isn't connected and offering email.

Shared changes made along the way:

- **Navbar:**
  - `inverse` mode: white logo, links and button over the dark intro, on desktop until the bar becomes fixed.
  - "Services" is underlined on service pages.
  - The dropdown navigates in place.
- **Features:**
  - The first card is rendered open.
  - On phones, cards toggle on tap, as in the source's current script; this applies to the homepage too.
  - On desktop, later cards open with the scroll inside a list kept at its expanded height.
- **Testimonials:** with fewer than four cards, the section gets 10rem of bottom padding.
- **Grid-less overviews:** on service pages, one placed before the logo reel keeps that reel's top margin, as on the source.
- **Homepage links:** the logo links and homepage cards now go to the local case studies.

Verified (2026-11-25):

- Section tops and heights on all four pages were compared at 1440×900 and 375×812. They match within 4px on desktop and 3px on phones.
- Visual comparisons: the intro with the inverse navbar, bento, stacked mid-scrub, form, timelines with note, and the capability tiles with descriptions.
- With real input: the form's validity gating, the overlay opening and closing (with no network request), phone feature tapping, and dropdown and Explore navigation with the transition.
- The homepage still matches the live site within 7px.
- The production build passes, with 33 static pages.

## Page transition

`PageTransition.tsx` reproduces the source's `.Loader`. It is mounted in `src/app/layout.tsx`, so it persists across `/` routes.

How it works:

1. Clicking a link to another `/` page (no new tab, no modifier keys, a different path) is intercepted before next/link handles it.
2. A 30% black backdrop fades in (0.5s) while a white panel grows up from the bottom: scaleY 0→1, 0.7s, power4.inOut.
3. The route changes under the panel, and the page scrolls to the top.
4. The backdrop drops at once and the panel fades out over 0.4s.
5. Entrance and scroll reveals wait for the page to be uncovered (`afterUncover`, the `html.loader` class), so the new page's animations play in view, as the source plays them after the loader hides.

Not animated, as on the source: browser back and forward, same-page links, external links, and anything when reduced motion is preferred.

Verified (2026-11-25):

- The panel's timing was sampled during a real click.
- Rapid double clicks give one transition.
- Cards, the reel, the logo, the navbar and the footer all transition.
- The production build passes.

## Case studies (`/projects/<slug>`)

All 22 case studies use the same section components: Tophead, Preview, Overview, Splitshow, Feedback (13 of them) and Nextcase. So they are built as one data-driven page rather than 22 hand-written ones.

How the data is produced:

- `scripts/cuberto-cases.py` parses the downloaded source pages into `cases/cases.json`: rich text with desktop-only and always line breaks, links, bold and lists, plus media paths, details, tiles, captions, the feedback quote and the next project.
- To regenerate, re-download the pages into a folder and run `python3 scripts/cuberto-cases.py <folder>`.

How the pages are built:

- `cases/CaseStudy.tsx` renders the sections, reusing the About page's building blocks (`about/parts.tsx`, `about/About.module.css`).
- Case-only parts are in `cases/Case.module.css`: tophead details, preview label, overview links and tiles, split sizes and captions, and the reel.
- The route pre-renders all 22 slugs with `generateStaticParams`. `dynamicParams = false` makes any other slug a 404.

Media: 426 files (141 MB) in `public/sites/cuberto/cases/<slug>/`, at the base resolution only. The source's `@1.5x` images (screens 1600px and wider) and `@2x` split images (retina) were not downloaded. Three source files had cache-busting query strings in their names, and daoway's `main.jpg` is really a PNG; these were saved as `main.png`, `screenshot/1.png` and `screenshot/4.mp4`.

Next-project reel, from the source's Reeller setup:

- One "Next project" item scrolls by every 15s, set in Suisse Intl light (300, now loaded).
- Scrolling runs it in reverse at 0.3× the scroll delta, then it eases back to normal speed and keeps the last direction.
- Hovering shows the next project in a 36rem cursor circle and inverts the text. It is the card video for 10 projects and the cover image for the other 12, as on the source.

Verified (2026-11-25):

- Every section's top and height on all 22 pages was compared with the live pages, in a 1440×900 frame and a 375×812 frame. Total heights match exactly on all 44 comparisons.
- Visual checks on FIND (details, Project button, tiles), Kzero ("Old site" label), Cisco (split captions) and Datalight (reel and cursor video).
- Navigation: Projects-page cards, homepage cards and the reel all open the local case study in the same tab, at the top, with Projects underlined.
- All 22 routes return 200, an unknown slug returns 404, and all 438 media URLs load.

Also changed:

- Project cards on the Projects page and the homepage now route locally.
- The navbar underlines its section on sub-pages.
- The cursor gained a `data-cursor="media"` image/video mode.

## Projects page

Source structure: an EntrylistSection (an "Our projects" heading, an intro line, 4 filter tabs and 22 project cards), then the shared Outro and Footer. The card list in `projects/content.ts` was generated from the source markup: names, captions, categories (`web`, `app`, `branding`) and the one `object-position` override (Kelvin Zero). Covers are in `public/sites/cuberto/projects/covers/` at 1x and 2x. Some of the source's `.jpg` URLs actually serve PNG data, so those files are saved as `.png`.

The Projects page also loads Suisse Intl bold (700, for the project names). Semibold (600) was added to the layout too; the About page's small buttons use it.

Motion and behavior, from the source's `EntrylistSection` and `Card` scripts:

| Element                 | Behavior                                                                                                                                                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Heading, intro, filters | Part of the page-enter timeline, so they play on load at any scroll position. Heading words are 0.1s apart. Filters rise 30px (50px on screens wider than 1000px) and fade in, power3.out 1s, 0.04s apart, starting at 0.2s. |
| Cards                   | Rise 70px (2s expo.out) and fade in (1s) as they scroll in. Cards entering together are staggered 0.1s apart (ScrollTrigger.batch).                                                                                          |
| Filter click            | The underline moves at once. The grid fades out (0.25s), is replaced by the matching cards (which reveal again) and fades back in (0.2s).                                                                                    |
| Card hover              | The preview scales to .98 and the image to 1.05 (1.2s expo.out). The cursor shows the ↗ arrow.                                                                                                                              |

Cards link to the live case studies on cuberto.com in a new tab, since those pages aren't cloned.

Verified (2026-11-25):

- At 1440×900 and 375×812, every measured position matches the source (8,622px and 12,196px total).
- The Branding filter shows the same 6 projects and the same 3,726px height as the source.
- All 22 cards reveal on a wheel scroll.
- These links reach `/projects` at the top of the page: navbar Projects, the homepage's "View all projects" button, and footer Projects on the About page.

Also fixed while building this: scroll reveals now also count elements already scrolled past, matching ScrollTrigger. Before this, reloading mid-page left content above the viewport hidden on both the About and Projects pages.

## About page sections

Source section order:

1. Tophead
2. Preview (lg)
3. Overview "Our goal"
4. Splitshow
5. Overview "advantage": header, divider, text and counters
6. Preview
7. Overview "awwwards"
8. Preview video (lg)
9. Overview "partners" logo grid
10. Feedback carousel
11. Splitshow
12. Summary "benefits", inverse
13. Summary "history"
14. Outro
15. Footer

The CSS values come from the source's own component stylesheets:

- `PreviewSection`
- `OverviewSection`
- `SummarySection`
- the inline `SplitshowSection`
- `FeedbackSection`, read from the CSSOM

### Motion

These values come from the source's GSAP modules (`transitions.*.js` and each section's script). Unless noted otherwise, each animation runs once and starts when the element's top enters the viewport.

| Element                         | Behavior                                                                                                                                                               |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Headers, captions, text         | SplitText words rise from 120%, 1.7s expo.out. Word delays spread over 0.6s in total. Captions use 0.1s per word; Summary headers use 0.2s.                            |
| Counters                        | Rise 70px (2s expo.out) and fade in (1s), 0.1s apart.                                                                                                                  |
| Partner logos                   | Fade in over 2s, 0.1s apart.                                                                                                                                           |
| Preview frame on screen at load | Opens from `inset(5% 10%)` at scale .9 over 2.5s (expo.out).                                                                                                           |
| Other preview frames            | Fade in over 1s.                                                                                                                                                       |
| Preview and split media         | Scale 1.05 and translate from −10% to 10% across the viewport, scroll-scrubbed. Split photos also fade in over 1s.                                                     |
| Dividers                        | Draw in from the left, scaleX 0→1 over 3s (expo.out).                                                                                                                  |
| Feedback carousel               | Swiper settings: 1 slide per view, loops, 30px space, 1s speed, grab cursor. Clicking a quote shows the next one, and hovering it switches the cursor to a long arrow. |
| Benefit icons                   | Rotate over 5s, linear. The "flexible terms" icon animates its stroke dashes instead.                                                                                  |

## Verified (2026-11-25)

Section positions and heights were compared against the live About page:

- **1440×900:** every section's top and height matches exactly, and the document height is 11,099px on both.
- **375×812:** every section matches exactly, and the document height is 9,845px on both.

Interactions tested with real input:

- Reveals complete after scrolling with the wheel.
- The carousel can be dragged both ways and loops at each end.
- Clicking a quote advances the carousel.
- The cursor switches to the arrow over a quote.
- These links reach `/about` at the top of the page: navbar About on desktop, mobile menu About, and footer About from the bottom of the homepage.
- The logo goes back to `/`.

There is no horizontal overflow at either width. Homepage geometry still matches the source to within 7px after the shared refactor.

Also fixed while checking: on mobile, the navbar had an extra 14px of grid padding, and the open-menu content widened the toggle column. The source has neither.

## Known gaps

- On the About page, the Outro heading and the footer still use the homepage's older reveal component, not the SplitReveal timings.
- The "★ 5.0 Google" buttons don't play Cuberto's button-entrance animation, where the border scales in and the labels rise.
- The homepage's text blocks don't use SplitReveal yet; only its headings reveal.
- The cursor's media and text modes aren't used on these pages, so they weren't rebuilt.
- Navigation links point to the live cuberto.com pages for every route not cloned yet (Services, Blog, Contacts, Privacy).
- Case studies use base-resolution media only. They look slightly softer on retina and very wide screens than the source.
- External links inside case studies (Launch project, App Store, Awwwards and so on) go to the real sites.
- The source's "empty" filter message isn't rebuilt; no filter on the source is empty.
