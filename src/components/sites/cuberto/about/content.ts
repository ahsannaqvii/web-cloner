const A = "/sites/cuberto/about";

export const media = {
  hero: `${A}/screenshot-1.jpg`,
  office: `${A}/screenshot-2.jpg`,
};

/** Two-column staggered photo pairs (SplitshowSection). `sm` = square crop, otherwise 1:1.248 portrait. */
export const splitshows = [
  [
    { src: `${A}/split-3.jpg`, src2x: `${A}/split-3@2x.jpg`, sm: true },
    { src: `${A}/split-2.jpg`, src2x: `${A}/split-2@2x.jpg`, sm: false },
  ],
  [
    { src: `${A}/split-5.jpg`, src2x: `${A}/split-5@2x.jpg`, sm: true },
    { src: `${A}/split-6.jpg`, src2x: `${A}/split-6@2x.jpg`, sm: true },
  ],
] as const;

/** About page copy, from infeniti.io/about. */
export const copy = {
  title: "More Than Software. A Partner in the Product.",
  aboutCaption: "About Infeniti",
  about:
    "At Infeniti, we build custom enterprise software for complex businesses that have outgrown standard solutions. Combining product thinking, engineering, and business understanding, we create technology designed around your operations and built for long-term growth.",
  pillarsHeader: "We believe software should move business forward.",
  pillarsHeader2: "WE BUILD WITH PURPOSE. WE THINK BEYOND THE BRIEF.",
  processHeader: "How We Build Software Around Your Business.",
  historyHeader: "Built Through the Work We Chose to Take On.",
};

export const pillars = [
  {
    text: "At Infeniti, we believe good software starts long before the first line of code. It starts with understanding the business, the people behind it, and the problems worth solving. We bring together business thinking, product strategy, and engineering to build solutions that make a meaningful difference to how organizations operate.",
  },
  {
    text: "We don't believe in simply taking requirements and turning them into deliverables. We question assumptions, challenge conventional approaches, and look for better ways to solve problems. Every business has its own way of working, and its technology should reflect that. We take ownership of what we build, think beyond the immediate requirement, and approach every engagement as a long-term technical partnership.",
  },
];

/** Same figures as the homepage tiles. The first one is hidden on phones. */
export const counters = [
  { value: "40", unit: "+", title: "clients served" },
  { value: "85", unit: "+", title: "projects delivered" },
  { value: "08", unit: "\u00a0years", title: "of experience" },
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
