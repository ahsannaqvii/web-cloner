import { ROUTES } from "../content";
import type { Service, ServiceSection } from "./content";

const A = "/sites/cuberto/services";

/**
 * Infeniti's four services (infeniti.io/service/<slug>), served at the existing local slugs so
 * links keep working. `source` is the infeniti.io slug each page's text comes from.
 */
export const catalog = [
  {
    slug: "web-design-development",
    source: "web-application-development",
    title: "Web & Application Development",
    summary:
      "We design and build custom web and mobile applications around complex business workflows, operational requirements, and long-term growth.",
    metaTitle: "Web & Application Development - Infeniti",
    deliver:
      "We design and develop custom web and mobile applications around your business processes, users, and operational requirements. From internal business software to customer-facing platforms, our approach combines product thinking, thoughtful design, and scalable engineering to create software built for long-term use.",
    vision:
      "We approach application development from the business outward—understanding the workflows, users, integrations, and operational requirements before defining the technology. This allows us to engineer custom business software that fits today’s needs while remaining flexible enough to evolve as the business grows.",
    introBg: `${A}/bg.BBUTsZfA_1UKeWD.webp`,
    cardBg: `${A}/11.CynirqW8_plnIS.webp`,
  },
  {
    slug: "product-design",
    source: "saas-development",
    title: "SaaS Development",
    summary:
      "Purpose-built SaaS platforms engineered around your business model, users, integrations, and long-term product roadmap.",
    metaTitle: "SaaS Development - Infeniti",
    deliver:
      "Building a SaaS product requires more than developing features. We combine product strategy, UX, architecture, and engineering to create platforms that are secure, scalable, and ready to evolve. From MVP development to established SaaS products, we build around your users, business model, and long-term product direction.",
    vision:
      "Every SaaS product begins with a clear understanding of its users, business model, and long-term requirements. We translate those requirements into a scalable architecture and product roadmap, then engineer the platform for reliability, security, and continued growth.",
    introBg: `${A}/bg.tR4z3dpu_ZSQ1B3.webp`,
    cardBg: `${A}/6.CHxhycMz_19vHG6.webp`,
  },
  {
    slug: "ux-ui-design",
    source: "mvp-development",
    title: "MVP Development",
    summary:
      "Turn a product idea into a focused, market-ready MVP designed to validate assumptions, engage real users, and provide a foundation for what comes next.",
    metaTitle: "MVP Development - Infeniti",
    deliver:
      "Our MVP development services take products from early concept to functional release. We combine product discovery, UX/UI design, scalable engineering, and focused development to help validate ideas without overbuilding the first version.",
    vision:
      "Every successful product starts with understanding the problem worth solving. We help turn early-stage ideas into focused, functional products built around real user needs and business goals. By validating assumptions early and prioritizing what matters, we avoid unnecessary complexity and establish a foundation for future growth. The goal isn't simply to launch an MVP, but to build the right product to learn, improve, and evolve.",
    introBg: `${A}/bg.B6H9KZ7T_Z1viYFn.webp`,
    cardBg: `${A}/12.78TrIbj-_OADf4.webp`,
  },
  {
    slug: "creative-development",
    source: "ai-solutions-and-automations",
    title: "AI Solutions & Automations",
    summary:
      "Streamline your workflows and nurture leads around the clock with intelligent, personalized communication systems.",
    metaTitle: "AI Solutions & Automations - Infeniti",
    deliver:
      "Our AI development services help organizations introduce intelligence into complex business processes. We combine AI, automation, data, and software engineering to create systems that improve efficiency, support better decisions, and integrate with existing operations.",
    vision:
      "We start with the business problem, not the AI model. We identify where intelligence or automation can create measurable value, determine the right data and technical approach, and integrate the solution into the systems and workflows your teams already use.",
    introBg: `${A}/bg.C406priL_ZoFllm.webp`,
    cardBg: `${A}/21.Cp10xIuR_aJhDe.webp`,
    banner: "ai",
  },
] as const;

/** Video banner shown after "Our Vision"; its button leads to the contact page. */
const bannerSection = (svc: (typeof catalog)[number]): ServiceSection[] =>
  "banner" in svc ? [{ type: "banner", banner: svc.banner, href: ROUTES.contact, cta: "Get in touch" }] : [];

export const serviceHref = (slug: string) => `${ROUTES.services}/${slug}`;

/**
 * Each page follows infeniti.io's service page: title + "What We Deliver" (hero), "Our Vision",
 * the other three services ("Solutions Tailored for Your Growth", with "View Service" links), and
 * the closing call to action. A service with a `banner` (AI) shows that video banner after "Our Vision". Left out: the "What We Deliver" label, the section subheading and
 * the "/projects done" counts. Images are Cuberto's service artwork.
 */
export const infenitiServices: Service[] = catalog.map((svc) => ({
  slug: svc.slug,
  metaTitle: svc.metaTitle,
  metaDescription: svc.vision,
  sections: [
    { type: "intro", bg: svc.introBg, title: [svc.title], text: [{ p: [svc.deliver] }] },
    {
      type: "overview",
      header: ["Our Vision"],
      divider: true,
      caption: { tag: "h3", content: ["Our Vision"] },
      text: [{ p: [svc.vision] }],
    },
    ...bannerSection(svc),
    {
      type: "feature",
      header: "Solutions Tailored for Your Growth",
      items: catalog
        .filter((other) => other.slug !== svc.slug)
        .map((other) => ({
          title: other.title,
          text: [{ p: [other.summary] }],
          bg: other.cardBg,
          href: serviceHref(other.slug),
          cta: "View Service",
        })),
    },
    {
      type: "outro",
      header: "Have a business problem worth solving?",
      text: "Tell us what you're building, or what isn't working.",
    },
  ],
}));
