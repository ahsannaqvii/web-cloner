import { ROUTES } from "../content";

const A = "/sites/infeniti/projects";

/**
 * infeniti.io/work projects, in its order. Names from infeniti.io; captions are the ones the
 * homepage cards use.
 * Cover + hover loop are the Infeniti ones the homepage cards use; links still go to the Cuberto
 * case study each homepage card points at.
 */
export const projects = [
  {
    slug: "daoway",
    name: "Padel Bazaar",
    caption: "Online marketplace for buying and selling padel rackets",
    media: "padel-marketplace",
  },
  {
    slug: "puntopago",
    name: "Artic Audit",
    caption: "Enterprise quality inspection software for garment manufacturing",
    media: "quality-inspection",
  },
  {
    slug: "flipaclip",
    name: "FindHer",
    caption: "On-demand services marketplace connecting skilled women with customers",
    media: "services-marketplace",
  },
  {
    slug: "sca",
    name: "Zehenify",
    caption: "Mental health practice management software for therapists and psychologists",
    media: "mental-health",
  },
  {
    slug: "find",
    name: "Routify",
    caption: "AI-powered driving test practice app with location-based mock sessions",
    media: "driving-practice",
  },
].map((p) => ({
  ...p,
  img: `${A}/${p.media}.jpg`,
  video: `${A}/${p.media}.mp4`,
  href: `${ROUTES.projects}/${p.slug}`,
}));
