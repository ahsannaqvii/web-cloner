/** Team and office photos from infeniti.io (about, home and career pages). */
const A = "/sites/infeniti/about";

export const media = {
  hero: `${A}/team-lounge.jpg`,
  office: `${A}/meeting-room.jpg`,
};

type SplitImage = { src: string; src2x?: string; sm: boolean };

/** Two-column staggered photo pairs (SplitshowSection). `sm` = square crop, otherwise 1:1.248 portrait. */
export const splitshows: [SplitImage, SplitImage][] = [
  [
    { src: `${A}/laptop-review.jpg`, sm: true },
    { src: `${A}/team-discussion.jpg`, sm: false },
  ],
  [
    { src: `${A}/pair-laptop.jpg`, sm: true },
    { src: `${A}/report-review.jpg`, sm: true },
  ],
];

/** About page copy, from infeniti.io/about. */
export const copy = {
  title: ["Business", "meets engineering"],
  aboutCaption: "About Infeniti",
  about:
    "At Infeniti, we build custom enterprise software for complex businesses that have outgrown standard solutions. Combining product thinking, engineering, and business understanding, we create technology designed around your operations and built for long-term growth.",
  pillarsHeader: "We build what off-the-shelf can't.",
  pillarsHeader2: ["WE BUILD WHAT", "OFF-THE-SHELF CAN'T"],
  processHeader: "How We Build Software Around Your Business.",
  historyTitle: "The Root of Our Success and Foundation We Stand On",
};

export const pillars = [
  {
    text: "We build software to support your off-the-shelf needs. Infeniti is a team of product thinkers and engineers who dig into how your business really works before writing a single line of code. Web apps, SaaS products, AI automations: if it moves your business forward, we build it.",
  },
  {
    text: "Just taking orders? No, thanks. We question the brief, challenge the obvious and look for the better way. Every business runs differently, and its software should too. We own what we build, we stay for the long run, and we treat your product like it's our own. That's a promise.",
  },
];

/** Same figures as the homepage tiles. The first one is hidden on phones. */
export const counters = [
  { value: "40", unit: "+", title: "clients served" },
  { value: "85", unit: "+", title: "projects delivered" },
  { value: "10", unit: "\u00a0years", title: "of experience" },
];

export const process = [
  {
    icon: "polygon",
    motion: "spin",
    title: "Business Understanding",
    text: "Learn the workflows, people, systems, and requirements behind the problem.",
  },
  {
    icon: "burst",
    motion: "spinReverse",
    title: "Product Thinking",
    text: "We question, refine, and shape requirements into software that solves the right business problem.",
  },
  {
    icon: "cross",
    motion: "stroke",
    title: "Engineering",
    text: "Design and engineer dependable software around the way your teams actually work.",
  },
  {
    icon: "rings",
    motion: "spinReverse",
    title: "Partnership",
    text: "We stay involved beyond launch, evolving the product as your business and requirements change.",
  },
] as const;

export const timeline = [
  {
    year: "2023",
    title: "Infeniti Takes Shape",
    text: "We started with a simple ambition: build thoughtful digital products and solve real business problems through better software.",
  },
  {
    year: "2024",
    text: "Our work moved deeper into the businesses behind the products—understanding workflows, challenging requirements, and helping shape what should be built before building it.",
  },
  {
    year: "2025",
    text: "We began taking on more complex operational challenges, building connected platforms, internal tools, automation, and software around the way businesses actually operate.",
  },
  {
    year: "2026",
    text: "Today, Infeniti combines product thinking, business understanding, and engineering to build purpose-built software for businesses that have outgrown generic solutions.",
  },
];

export type Feedback = {
  name: string;
  company: string;
  text: string;
  review?: string;
};
