# infeniti.io/service → /services

Content from https://www.infeniti.io/service (captured 2026-12-07), laid out with the local
Cuberto service-page sections (`ServicePage`). Data lives in
`src/components/sites/cuberto/services/overview.ts`.

| infeniti.io section | Local section | Notes |
| --- | --- | --- |
| Hero: "Software for Problems, Generic Tools Can't Solve." + intro | `intro` (dark hero) | Eyebrow "From Problem to Product" and the second button ("Talk To Our Team") dropped; Cuberto's single "Get in touch" button kept |
| "Solutions Tailored for Your Growth" — 4 services | `bento` (large/small/small/large cards) | Cards link to the local service page the navbar maps each service to. Dropped: subheading, category labels (e.g. "Enterprise Software Development"), "25+ /projects done" counts |
| "How we Turn Idea into impact" — 3 steps | `feature` (numbered process cards) | Subheading and the "How We Process Our Work" caption dropped |
| FAQ — 6 questions | `faq` | Answers verbatim (read from the collapsed accordion DOM) |
| "Have a business problem worth solving?" + form | `outro` | The inline form is replaced by the outro's link to /contact |

Images are Cuberto's service artwork (bento illustrations, process backgrounds, hero background).

## Service pages

| infeniti.io | Local |
| --- | --- |
| /service/web-application-development | /services/web-design-development |
| /service/saas-development | /services/product-design |
| /service/mvp-development | /services/ux-ui-design |
| /service/ai-solutions-and-automations | /services/creative-development |

Local slugs are the earlier Cuberto ones, kept so existing links work. Content is in
`src/components/sites/cuberto/services/infeniti.ts`. Each page: `intro` (title + "What We Deliver"),
`overview` ("Our Vision", like Cuberto's "Why Cuberto"), `feature` (the other three services with
"View Service" links), `outro`. Dropped: the "What We Deliver" label, the "Solutions Tailored…"
subheading, "/projects done" counts. Cuberto's logo reel, case studies, testimonials, process,
timelines and FAQ are gone because infeniti.io's service pages have no equivalent.
