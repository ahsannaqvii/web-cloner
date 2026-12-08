import { ROUTES } from "../content";

const A = "/sites/infeniti/projects";

export type Category = "web" | "app";

/** Filter tabs. Cuberto's "Branding" is left out: no Infeniti project is a branding project. */
export const filters: { id: "all" | Category; title: string }[] = [
  { id: "all", title: "All Projects" },
  { id: "web", title: "Websites" },
  { id: "app", title: "Applications" },
];

/**
 * infeniti.io/work projects, in its order. Names from infeniti.io; captions are the ones the
 * homepage cards use; categories follow each project's services on infeniti.io/work/<project>.
 * Cover + hover loop are the Infeniti ones the homepage cards use; links still go to the Cuberto
 * case study each homepage card points at.
 */
export const projects = [
  {
    slug: "daoway",
    name: "Padel Bazaar",
    caption: "Online marketplace for buying and selling padel rackets",
    categories: ["web", "app"],
    media: "padel-marketplace",
  },
  {
    slug: "puntopago",
    name: "Artic Audit",
    caption: "Enterprise quality inspection software for garment manufacturing",
    categories: ["web", "app"],
    media: "quality-inspection",
  },
  {
    slug: "flipaclip",
    name: "FindHer",
    caption: "On-demand services marketplace connecting skilled women with customers",
    categories: ["app"],
    media: "services-marketplace",
  },
  {
    slug: "sca",
    name: "Zehenify",
    caption: "Mental health practice management software for therapists and psychologists",
    categories: ["web"],
    media: "mental-health",
  },
  {
    slug: "find",
    name: "Routify",
    caption: "AI-powered driving test practice app with location-based mock sessions",
    categories: ["web", "app"],
    media: "driving-practice",
  },
].map((p) => ({
  ...p,
  categories: p.categories as Category[],
  img: `${A}/${p.media}.jpg`,
  video: `${A}/${p.media}.mp4`,
  href: `${ROUTES.projects}/${p.slug}`,
}));
