export const ORIGIN = "https://cuberto.com";

/** infeniti.io: only for pages with no local equivalent (careers, privacy policy). */
export const INFENITI = "https://www.infeniti.io";
export const CALENDLY = "https://calendly.com/infeniti-io/discovery-call";

/** cuberto.com paths that have a local clone; every other link goes to the live site. */
export const ROUTES = {
  home: "/",
  about: "/about",
  projects: "/projects",
  services: "/services",
  contact: "/contact",
} as const;

const A = "/sites/cuberto";

/** Navbar "Services" dropdown: Infeniti's service names (pages in services/infeniti.ts). */
export const services = [
  { title: "Web and Application Development", href: `${ROUTES.services}/web-design-development` },
  { title: "Custom SaaS Development", href: `${ROUTES.services}/product-design` },
  { title: "AI Solutions & Automations", href: `${ROUTES.services}/creative-development` },
  { title: "MVP Development", href: `${ROUTES.services}/ux-ui-design` },
  { title: "Custom AI Solutions", href: `${ROUTES.services}/creative-development` },
];

export const navLinks = [
  { title: "Projects", href: ROUTES.projects },
  { title: "About", href: ROUTES.about },
  { title: "Careers", href: `${INFENITI}/career` },
];

/** Homepage copy from infeniti.io (sections whose text is tied to images keep Cuberto's for now). */
export const home = {
  title: "Custom software & AI development company",
  intro:
    "We design and build web apps, SaaS products and AI automations for businesses ready to outgrow off-the-shelf tools.",
  aboutCaption: "About Infeniti",
  about:
    "Infeniti builds custom enterprise software for complex businesses that have outgrown standard solutions. Combining product thinking, engineering, and business understanding, we create technology designed around your operations and built for long-term growth.",
  logosHeader: "Trusted by Leading Clients",
  whyCaption: "Why Infeniti",
  why: "Built for businesses that expect more. Purpose-built software designed around complex workflows, teams and operational requirements.",
};

/** Homepage feature cards: Infeniti's four offerings (card background images unchanged). */
export const features = [
  {
    title: "Custom Business Software",
    text: "Purpose-built software designed around your workflows, teams, and operational requirements.",
  },
  {
    title: "Custom SaaS Replacement",
    text: "Replace restrictive SaaS with software you own, control, and evolve as you grow.",
  },
  {
    title: "Business Process Automation",
    text: "Turn repetitive processes into automated workflows that reduce operational friction.",
  },
  {
    title: "AI & Executive Intelligence",
    text: "Transform business data into intelligent dashboards, insights, and decision-making tools.",
  },
].map((f, i) => ({ ...f, bg: `${A}/features/${i + 1}.webp` }));

/** Infeniti's client logos from infeniti.io, in black (made by scripts/infeniti-client-logos.mjs). */
export const logos = [
  "Artistic Milliners",
  "Zehenify",
  "Routify",
  "Padel Bazaar",
  "Sync",
  "Cone Denim",
  "SFI",
  "ArtMill",
  "Karim & Co.",
].map((name, i) => ({ name, src: `/sites/infeniti/clients/client-${i + 1}-dark.png`, href: undefined }));

type Project = { slug: string; caption: string; sm?: boolean; ext?: string; media?: string };

/** `media` points a card at its own cover + loop (`<media>.jpg` / `<media>.mp4`) instead of Cuberto's. */
const project = ({ slug, caption, sm, ext = "jpg", media }: Project) => ({
  slug,
  caption,
  sm: Boolean(sm),
  img: media ? `${media}.jpg` : `${A}/projects/${slug}.${ext}`,
  video: media ? `${media}.mp4` : `${A}/projects/${slug}.mp4`,
  href: `${ROUTES.projects}/${slug}`,
});

/** Five cards with Infeniti's captions (reading order across the two columns); images are Cuberto's. */
export const workColumns = [
  [
    {
      slug: "puntopago",
      caption: "Enterprise quality inspection software for garment manufacturing",
      media: "/sites/infeniti/projects/quality-inspection",
    },
    {
      slug: "sca",
      caption: "Mental health practice management software for therapists and psychologists",
      media: "/sites/infeniti/projects/mental-health",
    },
    {
      slug: "flipaclip",
      caption: "On-demand services marketplace connecting skilled women with customers",
      sm: true,
      media: "/sites/infeniti/projects/services-marketplace",
    },
  ],
  [
    {
      slug: "find",
      caption: "AI-powered driving test practice app with location-based mock sessions",
      media: "/sites/infeniti/projects/driving-practice",
    },
    {
      slug: "daoway",
      caption: "Online marketplace for buying and selling padel rackets",
      sm: true,
      media: "/sites/infeniti/projects/padel-marketplace",
    },
  ],
].map((col) => col.map(project));

/** Infeniti's client feedback, verbatim from infeniti.io. Shown with name and role (no logos). */
export const testimonials = [
  {
    name: "Ariz Razi",
    role: "Director Quality, Artistic Milliners",
    text: "An excellent experience from start to finish. The project was delivered ahead of schedule, with a smooth and well-managed execution. We are very satisfied with the outcome and look forward to building a long-term technology partnership.",
  },
  {
    name: "Meeran Rizwan",
    role: "Co-Founder, Dragon Fruit Farms",
    text: "I recently hired Infeniti to design a logo for my company, and I am thoroughly impressed with the results. The team at Infeniti understood my vision and translated it into a logo that perfectly represents my brand. Their professionalism, creativity, and attention to detail exceeded my expectations. I highly recommend Infeniti to anyone looking for top-notch design services.",
  },
  {
    name: "Waqar Ali",
    role: "Founder, Zehenify",
    text: "The project was delivered to an exceptional standard, with clear and consistent communication throughout the entire process. Everything remained well organized from start to finish, resulting in a smooth engagement and an excellent final outcome. We look forward to working together again.",
  },
  {
    name: "Muzzammil Akram",
    role: "Chief Operating Officer (CEO), SEO Masterz",
    text: "The team went above and beyond throughout the engagement, delivering ahead of schedule and giving us valuable additional time. Their support continued well beyond delivery, making the overall experience exceptional.",
  },
  {
    name: "Khadeeja",
    role: "Founder, Routify",
    text: "Our project with Infeniti ran over several months, and they remained consistent and reliable throughout. They met deadlines, welcomed feedback, understood our requirements well, and were always willing to offer their own perspective when needed. We especially appreciated their support with last-minute changes and would happily recommend them.",
  },
];

/** Homepage FAQ: from infeniti.io/service, plus the services and quick-MVP questions. */
export const faqs: { q: string; a: string[] }[] = [
  {
    q: "What services does Infeniti provide?",
    a: [
      "We design and build purpose-built software around complex workflows and operational requirements. Our services are web and application development, custom SaaS development, MVP development, and AI solutions and automations.",
      "This covers custom business software, replacing restrictive SaaS with software you own, automating repetitive processes, and turning business data into dashboards and insights that support decisions.",
    ],
  },
  {
    q: "When should we consider custom software instead of SaaS?",
    a: [
      "Custom software makes sense when standard tools no longer fit your workflows, require constant workarounds, or limit how the business operates. We assess the business case first and recommend custom development only where it creates clear long-term value.",
    ],
  },
  {
    q: "How long does it take to build an MVP?",
    a: [
      "Our MVP development process runs in six steps: discovery, architecture planning, sprint-based development, quality assurance, launch, and iteration. We complete this entire cycle in 8 to 12 weeks. Every step is mapped out before we write a single line of code.",
    ],
  },
  {
    q: "Can you help launch an MVP quickly?",
    a: [
      "Absolutely. We've helped startups launch MVPs within just a few months by focusing on what matters most: validating the product idea instead of building every possible feature.",
      "Our team works closely with founders to define the minimum feature set, prioritize user flows and create a polished product that is ready for investors, early adopters or market testing.",
      "As your business grows, the MVP can naturally evolve into a fully featured product without starting over.",
    ],
  },
  {
    q: "Can Infeniti integrate with software we already use?",
    a: [
      "Yes. We start by mapping the systems already critical to your operations and identifying how data needs to move between them. From ERPs and CRMs to payment platforms, internal databases, and third-party APIs, integrations are designed as part of the system architecture.",
    ],
  },
  {
    q: "Who owns the software you build?",
    a: [
      "The client owns the source code once the project is completed and final delivery has been made. We hand over the codebase, repositories, documentation, and agreed project assets, giving your team full control over the software going forward.",
    ],
  },
  {
    q: "What happens if we stop working together?",
    a: [
      "We build so that another capable engineering team can take over without rebuilding the product from scratch. Code, repositories, infrastructure access, and technical documentation remain structured and transferable—long-term partnerships should come from value, not technical dependency.",
    ],
  },
  {
    q: "How will our existing data be migrated to the new software?",
    a: [
      "We start by mapping the existing and target data models through ERDs, then define schema mappings, transformations, and migration rules. Data pipelines are built and tested for integrity before cutover, with reconciliation checks to ensure records move accurately between systems.",
    ],
  },
];

export const footerNav = [
  { title: "Home", href: ROUTES.home },
  { title: "About", href: ROUTES.about },
  { title: "Projects", href: ROUTES.projects },
  { title: "Services", href: ROUTES.services },
  { title: "Careers", href: `${INFENITI}/career` },
  { title: "Contact", href: ROUTES.contact },
];

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/infenitiofficial/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/infeniti" },
  { name: "Instagram", href: "https://www.instagram.com/infeniti.io/" },
] as const;
