/** infeniti.io/career and infeniti.io/career/<slug> copy, laid out in the site's About-page design. */
import type { SplitImage } from "../about/parts";

const A = "/sites/infeniti/career";

export const careers = {
  title: ["Build your best career", "with Infeniti"],
  lead: "Join a product-focused software company solving real business problems with modern technology. Build, learn, and grow alongside people who care about the craft.",
  aboutCaption: "Life at Infeniti",
  about:
    "At Infeniti, we believe great software starts with understanding the business behind it. We are a product-focused software company where engineers, designers, and product thinkers work together to solve complex, real-world problems. From custom enterprise software and SaaS products to AI-powered solutions and business process automation, we build technology with purpose — creating products that businesses can depend on, and work our people can be proud of.",
  valuesHeader: "How we think. How we work.",
  whyHeader: "Why Infeniti?",
  whyCaption: ["More ownership.", "Better problems."],
  whyLead:
    "Work you can genuinely be proud of. Small teams, real responsibility, and products that actually ship. Here, your ideas shape what gets built, and your growth is part of the plan, not an afterthought.",
  openingsHeader: "Explore our current openings",
  openingsCaption: "Open careers",
  openingsLead: "Find your next great challenge and discover the roles where you can make a real impact.",
  testimonialsCaption: ["Hear from", "our team"],
};

export const careerPhotos: [SplitImage, SplitImage][] = [
  [
    { src: `${A}/laptop-pair.jpg`, sm: true },
    { src: `${A}/phone-chat.jpg`, sm: false },
  ],
  [
    { src: `${A}/report-meeting.jpg`, sm: true },
    { src: `${A}/lobby.jpg`, sm: true },
  ],
];

export const values = [
  {
    title: "Think Before You Build",
    text: "Understand the problem, question assumptions, then choose the right solution.",
  },
  {
    title: "Ownership",
    text: "Take responsibility beyond your task. What we ship and the impact it creates both matter.",
  },
  {
    title: "Care About the Craft",
    text: "Details matter. We hold our engineering, design, and product decisions to a high standard.",
  },
  { title: "Stay Curious", text: "Explore new technologies, challenge familiar approaches, and never stop learning." },
  { title: "Effective Communication", text: "Good collaboration starts with clear thinking, and direct communication." },
  {
    title: "Build for the Real World",
    text: "We solve real business problems, not hypothetical ones. Practicality matters.",
  },
  { title: "Move With Intent", text: "Work with urgency where it matters, without sacrificing thoughtfulness." },
  {
    title: "Grow Together",
    text: "Share what you know, challenge respectfully, and help the people around you grow.",
  },
  {
    title: "Raise the Bar",
    text: "Good can always become better. We continuously improve our products, processes, and ourselves.",
  },
];

export const benefits = [
  { title: "Meaningful Work", text: "Build real products that solve meaningful business problems." },
  { title: "Room to Grow", text: "Take ownership, keep learning, and grow with every project." },
  { title: "Modern Technology", text: "Work with modern tools, AI, and technologies." },
  { title: "Shape the Product", text: "Shape product decisions and contribute beyond your role." },
];

export const employeeTestimonials = [
  {
    name: "Hamza Anwar Mohiuddin",
    company: "Software Engineer",
    text: "My time at Infeniti has been one of the most defining experiences of my career so far. It has helped me grow not only technically, but also in how I think and approach problems as an engineer. Working with the team taught me to take greater ownership, think through problems more carefully, and focus on practical solutions.",
  },
  {
    name: "Hammad Ahmed",
    company: "Senior iOS Developer",
    text: "I had a great experience working with the team. Communication was clear, deliverables were well aligned, and I always had the support and guidance I needed. I really appreciated how every decision was discussed collaboratively, with the client’s needs and the overall success of the product kept at the center.",
  },
  {
    name: "Aneeq Fayyaz Karim",
    company: "Junior DevOps Engineer",
    text: "Working at Infeniti has helped me understand industry practices and standards while broadening my way of thinking about how secure infrastructures are designed, developed, and scaled from zero to millions of users.",
  },
  {
    name: "Amman Soomro",
    company: "Senior Software Engineer",
    text: "The most valuable aspect of working at Infeniti is its culture and vision. We never feel like just another employee; instead, we feel valued, connected, and part of the team.",
  },
];

/** Job description, in order: paragraphs, section headings, bullet lists and pulled-out quotes. */
export type Block = { p: string } | { h: string } | { ul: string[] } | { q: string };

export type Job = {
  slug: string;
  title: string;
  location: "Remote" | "On Site";
  type: "Full time" | "Part time";
  summary: string;
  body: Block[];
};

export const jobs: Job[] = [
  {
    slug: "forward-deployed-engineer",
    title: "Forward Deployed Engineer",
    location: "Remote",
    type: "Part time",
    summary: "Full Stack Developer (Node.js + React/Next.js)",
    body: [
      {
        p: "As a Forward Deployed Engineer (FDE), you will work closely with the client, our engineering and product teams to build, improve, maintain, and scale web and mobile applications. You'll get hands-on exposure to the full software development lifecycle, from understanding requirements and making technical decisions to writing code, testing, deploying, and continuously improving products.",
      },
      {
        p: "We expect engineers at Infeniti to develop ownership, product knowledge, and product intuition alongside their technical skills. You should understand not only how something works, but also why it exists, who uses it, and how your work contributes to the overall product and business.",
      },
      { h: "What You'll Do" },
      {
        ul: [
          "Develop, test, debug, and maintain web and mobile software applications.",
          "Work with senior engineers and product teams to understand requirements and translate them into reliable technical solutions.",
          "Take ownership of assigned features and follow them through from development to deployment and improvement.",
          "Learn the product, its users, workflows, and business objectives rather than treating tasks as isolated tickets.",
          "Develop product intuition by understanding how technical decisions affect usability, performance, scalability, and the overall user experience.",
          "Write clean, maintainable, and well-structured code following established engineering practices.",
          "Build responsive and accessible interfaces using HTML, CSS, JavaScript, React, and Next.js.",
          "Work with modern frontend patterns and tools including React Router, TanStack Query, and the broader TanStack ecosystem.",
          "Build and integrate APIs and backend services using Node.js.",
          "Work with relational databases, particularly PostgreSQL, and understand how application code interacts with data.",
          "Use tools such as Orval for typed API clients and integrate generated API definitions into frontend applications.",
          "Work with component libraries and UI systems such as shadcn/ui to build consistent, reusable interfaces.",
          "Participate in code reviews, technical discussions, testing, debugging, and deployment activities.",
          "Investigate and resolve bugs and production issues.",
          "Understand asynchronous JavaScript, including Promises, async/await, the event loop, and non-blocking I/O.",
          "Work with APIs, databases, third-party services, and other components required to build modern software products.",
          "Continuously learn new technologies, tools, and software development practices.",
          "Contribute to improving engineering processes, documentation, code quality, and product reliability.",
        ],
      },
      { h: "What We're Looking For" },
      {
        ul: [
          "Bachelor's degree in Computer Science, Software Engineering, or a related field, or equivalent practical experience.",
          "Strong understanding of JavaScript fundamentals, including asynchronous programming, Promises, async/await, closures, and the event loop.",
          "Good understanding of HTML and CSS, including responsive layouts and modern frontend practices.",
          "Experience with or strong foundational knowledge of React and component-based UI development.",
          "Familiarity with Next.js and modern React application architecture.",
          "Understanding of routing concepts and familiarity with tools such as React Router.",
          "Understanding of data fetching and server-state management, with exposure to TanStack Query or similar tools.",
          "Familiarity with the TanStack ecosystem is a plus.",
          "Basic understanding of Node.js and backend development.",
          "Understanding of REST APIs and how frontend applications communicate with backend services.",
          "Familiarity with PostgreSQL or another relational database.",
          "Familiarity with Git and modern software development workflows.",
          "Exposure to tools such as Orval, OpenAPI-generated clients, or similar API development tooling is a plus.",
          "Familiarity with component libraries such as shadcn/ui is a plus.",
          "Ability to understand existing codebases and contribute to production software.",
          "Strong problem-solving and debugging skills.",
          "Good communication and collaboration skills.",
          "Curiosity and willingness to learn beyond assigned tasks.",
          "A mindset of ownership and responsibility for the quality of your work.",
          "Interest in understanding products, users, and business problems, not just technical implementation.",
        ],
      },
      { h: "Technical Expertise" },
      {
        p: "As an engineer at Infeniti, you'll work with a modern TypeScript and JavaScript-based stack across frontend and backend applications. Our engineering environment includes technologies such as:",
      },
      {
        ul: [
          "Frontend: React, Next.js, React Router, HTML, CSS, JavaScript/TypeScript, shadcn/ui",
          "Data & State: TanStack Query and the broader TanStack ecosystem",
          "Backend: Node.js, REST APIs",
          "Database: PostgreSQL",
          "API Tooling: OpenAPI, Orval, generated API clients",
          "Engineering: Git, modern development workflows, testing, debugging, code reviews, and production deployments",
        ],
      },
      {
        p: "You don't need to know every technology on day one. What matters is having strong fundamentals and the ability to learn and work effectively within an evolving technical stack.",
      },
      { h: "Product Mindset" },
      { p: "At Infeniti, we believe good engineers should have product intuition." },
      {
        p: "You won't always be given every answer in a ticket. We expect you to ask questions, understand the context behind a requirement, identify potential problems, and think about how a feature will actually be used. You will gradually be expected to move from “I completed the task.” to:",
      },
      { q: "I understand what we're building, why we're building it, and I can help make it better." },
      { h: "Why Join Infeniti?" },
      {
        p: "You'll work on real software products used by real businesses, while gaining exposure to the complete product development lifecycle. You'll have the opportunity to work alongside experienced engineers, work with a modern software stack, contribute to meaningful features, and grow from executing tasks to taking genuine ownership of software.",
      },
    ],
  },
  {
    slug: "growth-outreach-specialist",
    title: "Growth Outreach Specialist",
    location: "Remote",
    type: "Part time",
    summary:
      "Drive B2B growth by identifying the right prospects, creating meaningful conversations, and building scalable outbound outreach systems.",
    body: [
      {
        p: "At Infeniti, growth isn't just about sending more messages. It's about finding the right businesses, understanding their problems, starting meaningful conversations, and turning those conversations into opportunities.",
      },
      {
        p: "As a Growth Outreach Specialist, you will take ownership of Infeniti's outbound growth efforts. You'll research potential clients, identify decision-makers, build prospect lists, create personalized outreach, manage campaigns, track responses, and continuously improve our approach based on what works.",
      },
      {
        p: "You'll work closely with the founders and business team to understand our services, ideal clients, positioning, and the problems we solve. Over time, we expect you to develop strong product knowledge, business intuition, and ownership so you can identify opportunities rather than simply execute outreach instructions.",
      },
      { h: "What You'll Do" },
      {
        ul: [
          "Research and identify potential B2B clients that match Infeniti's ideal customer profile.",
          "Find relevant companies, decision-makers, founders, CTOs, product leaders, and other key stakeholders.",
          "Build and maintain accurate, high-quality prospect lists.",
          "Conduct outbound prospecting through channels such as LinkedIn and email.",
          "Write personalized cold emails, LinkedIn messages, and other outreach communication.",
          "Understand a prospect's business, products, challenges, and potential technology needs before reaching out.",
          "Manage and follow up with prospects throughout the outreach process.",
          "Track outreach activity, responses, meetings, and conversion metrics.",
          "Test different messaging, industries, personas, offers, and outreach strategies.",
          "Identify patterns in successful and unsuccessful outreach and continuously improve campaigns.",
          "Work with the founders to refine Infeniti's ideal customer profile, positioning, and outreach strategy.",
          "Research industries and businesses to identify potential software development, product development, digital transformation, and custom software opportunities.",
          "Maintain organized records of prospects and conversations in the relevant CRM or outreach tools.",
          "Help build repeatable and scalable lead generation and business development processes.",
          "Take ownership of outreach targets and continuously look for ways to improve the quality and efficiency of our growth pipeline.",
        ],
      },
      { h: "What We're Looking For" },
      {
        ul: [
          "1+ years of experience in B2B sales, lead generation, business development, outreach, or a similar role is preferred.",
          "Strong written and verbal communication skills.",
          "Comfortable conducting research and finding relevant businesses and decision-makers online.",
          "Familiarity with LinkedIn, email outreach, lead generation, CRM, and prospecting tools.",
          "Strong attention to detail when researching companies and prospects.",
          "Ability to personalize outreach instead of relying entirely on generic templates.",
          "Good understanding of B2B sales and outbound prospecting principles.",
          "Ability to understand a company's business model and identify potential pain points.",
          "Comfortable working with targets, metrics, and performance data.",
          "Strong organizational and follow-up skills.",
          "Self-motivated and proactive, with the ability to work independently.",
          "Willingness to learn about software, technology, and the products and services we offer.",
        ],
      },
      { h: "Ownership" },
      { p: "You will have ownership of your outreach pipeline." },
      {
        p: "That means researching prospects, deciding how to approach them, tracking what happens, and learning from the results.",
      },
    ],
  },
  {
    slug: "seo-specialist",
    title: "SEO Specialist",
    location: "Remote",
    type: "Full time",
    summary:
      "Drive organic growth through technical SEO, keyword research, content strategy, and continuous search performance optimization.",
    body: [
      {
        p: "At Infeniti, SEO is about more than ranking for keywords. It's about understanding what people are searching for, creating useful content around those searches, and building a strong organic growth engine for the business.",
      },
      {
        p: "As an SEO Specialist, you will take ownership of Infeniti's SEO efforts across keyword research, on-page optimization, technical SEO, content planning, competitor analysis, and performance tracking. You'll work closely with the content and business teams to identify opportunities that can increase organic visibility, qualified traffic, and business inquiries.",
      },
      { h: "What You'll Do" },
      {
        ul: [
          "Conduct keyword research to identify relevant, high-intent, and commercially valuable search opportunities.",
          "Build and maintain keyword maps and content plans for different website pages and topics.",
          "Perform on-page SEO including title tags, meta descriptions, headings, internal linking, URL structures, image optimization, and content optimization.",
          "Conduct technical SEO audits and identify issues affecting crawling, indexing, website performance, and search visibility.",
          "Develop SEO strategies for service pages, landing pages, blog content, case studies, and other website assets.",
          "Analyze competitors to identify keyword gaps, content opportunities, backlink opportunities, and areas where Infeniti can differentiate.",
          "Work with writers and content strategists to turn keyword research into useful, search-focused content.",
          "Optimize existing content based on search performance and changing search intent.",
          "Monitor keyword rankings, organic traffic, impressions, clicks, CTR, conversions, and other relevant SEO metrics.",
          "Use tools such as Google Search Console, Google Analytics, Google Keyword Planner, Ahrefs, Semrush, or similar SEO platforms.",
          "Identify opportunities for internal linking, content clusters, long-tail keywords, and topical authority.",
          "Research search intent and ensure content matches what users are actually looking for.",
          "Monitor Google algorithm updates and changes in SEO best practices.",
          "Track SEO performance and prepare regular reports highlighting progress, opportunities, and recommended actions.",
          "Continuously test, analyze, and improve SEO strategies based on performance data.",
        ],
      },
      { h: "What We're Looking For" },
      {
        ul: [
          "1.5+ years of experience in SEO or a related digital marketing role is preferred.",
          "Strong understanding of keyword research, search intent, on-page SEO, and technical SEO.",
          "Experience using Google Search Console and Google Analytics.",
          "Familiarity with SEO tools such as Ahrefs, Semrush, Google Keyword Planner, or similar platforms.",
          "Understanding of website structure, HTML basics, metadata, canonical tags, redirects, sitemaps, robots.txt, and indexing.",
          "Strong understanding of internal linking and content optimization.",
          "Ability to identify valuable keywords beyond high-volume search terms, including long-tail and low-competition opportunities.",
          "Strong analytical and research skills.",
          "Good understanding of content marketing and how SEO integrates with broader digital marketing.",
          "Strong written communication and attention to detail.",
          "Ability to independently research, identify opportunities, execute improvements, and measure results.",
          "Willingness to stay updated with changes in search engines and modern SEO practices.",
        ],
      },
      { h: "Ownership" },
      { p: "You will take ownership of Infeniti's SEO growth rather than simply completing individual SEO tasks." },
      {
        p: "You'll be expected to identify opportunities, prioritize them, execute or coordinate the required work, measure the results, and continuously improve the strategy. We value someone who can look at a website and ask:",
      },
      { q: "What should we rank for, why aren't we ranking for it, and what should we do next?" },
      { h: "SEO Areas You'll Work On" },
      {
        ul: [
          "Keyword Research",
          "Search Intent Analysis",
          "On-Page SEO",
          "Technical SEO",
          "Content Strategy",
          "Competitor Analysis",
          "Internal Linking",
          "Content Optimization",
          "Local & International SEO",
          "SEO Analytics & Reporting",
          "Google Search Console",
          "Google Analytics",
          "Organic Growth Strategy",
        ],
      },
    ],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    location: "On Site",
    type: "Full time",
    summary:
      "Design intuitive, thoughtful, and visually strong digital experiences across web and mobile products, from the first wireframe to the final shipped interface.",
    body: [
      { p: "We are looking for a UI/UX Designer who cares about both how a product looks and how it works." },
      {
        p: "At Infeniti, you'll work on real web and mobile products, turning ideas, business requirements, and user problems into clear, usable, and polished digital experiences. You'll be involved throughout the design process, from understanding the problem and mapping user flows to creating wireframes, high-fidelity interfaces, prototypes, and working closely with developers through implementation.",
      },
      {
        p: "We're looking for someone with a strong eye for detail, but also someone who can think beyond individual screens. Good design isn't just about making an interface look good. It's about making the right information easy to understand, making complex workflows feel simple, and helping users accomplish what they came to do.",
      },
      { h: "What You'll Do" },
      {
        ul: [
          "Design user experiences and interfaces for web applications, mobile applications, dashboards, SaaS products, and other digital products.",
          "Understand business requirements, user needs, and product goals before jumping into visual design.",
          "Create user flows, information architecture, wireframes, prototypes, and high-fidelity UI designs.",
          "Translate complex requirements and workflows into simple, intuitive experiences.",
          "Build polished interfaces with strong attention to typography, spacing, hierarchy, layout, color, and interaction.",
          "Create interactive prototypes in Figma to communicate and validate design ideas.",
          "Develop and maintain reusable components and design systems to keep products consistent and scalable.",
          "Design responsive experiences across desktop, tablet, and mobile where required.",
          "Work closely with developers throughout implementation and ensure the final product reflects the intended design.",
          "Review implemented interfaces and identify visual, interaction, and usability issues.",
          "Iterate on designs based on feedback, usability findings, product requirements, and technical constraints.",
          "Present design decisions clearly to internal teams and clients when required.",
          "Conduct competitor research and explore existing patterns and solutions when useful.",
          "Keep up with modern UI/UX practices, interaction patterns, accessibility, and evolving digital product standards.",
        ],
      },
      { h: "What We're Looking For" },
      {
        ul: [
          "1.5+ years of experience in UI/UX design, product design, or a similar role is preferred.",
          "A strong portfolio demonstrating real UI/UX work and your design process.",
          "Strong proficiency in Figma, including components, Auto Layout, prototyping, and design systems.",
          "Solid understanding of UX principles, user flows, information architecture, interaction design, and usability.",
          "Strong visual design skills with a good understanding of typography, spacing, color, grids, and layout.",
          "Ability to design for both web and mobile platforms.",
          "Ability to turn vague requirements into clear design solutions.",
          "Good understanding of responsive design and common web and mobile interface patterns.",
          "Ability to communicate design decisions and explain the reasoning behind your work.",
          "Comfortable working directly with developers and understanding the practical constraints of implementation.",
          "Strong attention to detail without losing sight of the bigger user experience.",
          "Good communication, collaboration, and problem-solving skills.",
          "Ability to manage multiple design tasks and work independently when needed.",
        ],
      },
      { h: "What Matters to Us" },
      {
        p: "We care about designers who can explain why something should work a certain way, not just show us how it looks.",
      },
      {
        p: "You should be comfortable asking questions when a requirement doesn't make sense, challenging a confusing workflow, spotting inconsistencies, and proposing a better solution.",
      },
      {
        p: "You don't have to know everything. But you should be curious about the products you're designing and interested in understanding the people who use them.",
      },
      { h: "Your Design Process" },
      { p: "You may work across the entire design cycle:" },
      { q: "Understand → Explore → Wireframe → Prototype → Design → Validate → Handoff → Refine" },
      {
        p: "The exact process will vary from project to project. What matters is that you can move from a problem or requirement to a thoughtful design solution and stay involved until that solution is actually built.",
      },
      { h: "Portfolio" },
      { p: "A portfolio is an important part of the application." },
      {
        p: "We're interested in seeing how you think, not just a collection of polished screens. Where possible, your portfolio should show the problem, your approach, design decisions, iterations, and the final outcome.",
      },
    ],
  },
  {
    slug: "content-strategist",
    title: "Content Strategist",
    location: "Remote",
    type: "Full time",
    summary:
      "Create compelling visual content, concepts, and creative assets that strengthen Infeniti’s brand across social media and digital channels.",
    body: [
      { p: "We are looking for a Content Strategist who can turn ideas into content people actually want to consume." },
      {
        p: "At Infeniti, you'll work across social media, campaigns, presentations, case studies, and other brand touchpoints to communicate what we do in a clear and compelling way. You'll take ideas from our founders, engineers, designers, and business team and turn them into content that is visually strong, easy to understand, and aligned with the Infeniti brand.",
      },
      {
        p: "This role sits at the intersection of content, design, storytelling, and technology. You should be comfortable taking a rough idea and figuring out how it should become a carousel, social post, short-form video, graphic, case study, or another visual format.",
      },
      {
        p: "We're not looking for someone who simply makes things look good. We want someone who understands why a piece of content should exist, who it's for, and what we want the audience to take away from it.",
      },
      { h: "What You'll Do" },
      {
        ul: [
          "Create visual content for LinkedIn, Instagram, and other relevant social platforms.",
          "Turn ideas, insights, technical concepts, and business topics into clear and engaging visual content.",
          "Design carousels, social posts, infographics, presentations, case studies, and other marketing materials.",
          "Work with founders and internal teams to develop content ideas and translate them into finished creative.",
          "Help develop and maintain a consistent visual identity across Infeniti's content.",
          "Create content around Infeniti's projects, products, capabilities, company culture, and industry insights.",
          "Work with the content and marketing team to turn content ideas into strong visual narratives.",
          "Design content that works across different formats, dimensions, and platforms.",
          "Support short-form video and Reel concepts with visual direction, storyboards, graphics, and editing where required.",
          "Repurpose existing content into different formats without making it feel repetitive.",
          "Create presentation decks and visual materials for client meetings, proposals, and internal use.",
          "Work with designers, developers, and content strategists to understand technical subjects and communicate them effectively.",
          "Research current design, content, and social media trends and identify ideas that could be relevant to Infeniti.",
          "Review the performance of published content and use what you learn to improve future creative.",
          "Maintain organized source files and reusable design assets.",
        ],
      },
      { h: "What We're Looking For" },
      {
        ul: [
          "1+ years of experience in content design, graphic design, social media design, or a similar role is preferred.",
          "A strong portfolio showing social media content, visual storytelling, branding, presentations, or digital marketing work.",
          "Strong proficiency in tools such as Figma, Canva, Adobe Photoshop, Illustrator, or similar design software.",
          "Strong understanding of typography, composition, spacing, hierarchy, layout, and visual storytelling.",
          "Ability to create content that feels modern, clear, and visually distinctive.",
          "Good understanding of LinkedIn and Instagram content formats and how audiences behave on each platform.",
          "Ability to take a rough concept and turn it into a finished piece of content independently.",
          "Strong attention to detail and consistency.",
          "Good written communication and the ability to understand and simplify complex information.",
          "Ability to work with feedback and iterate quickly.",
          "Comfortable working in a fast-moving environment with multiple content and design requirements.",
          "Curiosity about technology, software, startups, business, and digital products.",
        ],
      },
      {
        p: "Most importantly, we want someone who can grow from executing content to owning the creative direction behind it.",
      },
    ],
  },
  {
    slug: "linkedin-outreach-specialist",
    title: "LinkedIn Outreach Specialist",
    location: "Remote",
    type: "Full time",
    summary:
      "Build and manage targeted LinkedIn outreach campaigns that connect Infeniti with relevant decision-makers and generate qualified business opportunities.",
    body: [
      {
        p: "We are looking for a LinkedIn Outreach Specialist to help us build meaningful conversations with potential clients through LinkedIn.",
      },
      {
        p: "You'll be responsible for researching companies and decision-makers, identifying relevant prospects, building targeted outreach lists, writing personalized messages, managing conversations, and continuously improving our outreach approach.",
      },
      {
        p: "This role is not about sending hundreds of generic connection requests. We want someone who can understand who we should reach out to, why they may need our services, and how to start a conversation that feels relevant and human.",
      },
      {
        p: "You'll work closely with the founders and business team to understand Infeniti's services, ideal clients, target industries, and positioning.",
      },
      { h: "What You'll Do" },
      {
        ul: [
          "Research companies, founders, executives, CTOs, product leaders, and other relevant decision-makers on LinkedIn.",
          "Identify prospects that match Infeniti's ideal customer profile.",
          "Build and maintain targeted prospect lists.",
          "Develop personalized LinkedIn connection requests and outreach messages.",
          "Manage LinkedIn conversations and follow-ups with prospects.",
          "Research a prospect's company, role, products, and potential business challenges before initiating outreach.",
          "Identify potential software development, product development, AI, digital transformation, and custom software opportunities.",
          "Test different messaging approaches, positioning, industries, and prospecting strategies.",
          "Track outreach activity, conversations, responses, meetings, and qualified opportunities.",
          "Maintain accurate prospect and conversation records.",
          "Monitor outreach performance and identify opportunities to improve response and conversion rates.",
          "Work with the founders to refine messaging and improve the overall outbound strategy.",
          "Stay up to date with LinkedIn prospecting practices, B2B outreach trends, and relevant sales tools.",
          "Help develop repeatable processes for LinkedIn lead generation and business development.",
        ],
      },
      { h: "What We're Looking For" },
      {
        ul: [
          "2+ years of experience in LinkedIn outreach, lead generation, business development, sales development, or a similar role is preferred.",
          "Strong written English and communication skills.",
          "Experience using LinkedIn for B2B prospecting and outreach.",
          "Ability to research companies and identify relevant decision-makers.",
          "Strong understanding of personalized outreach and relationship building.",
          "Ability to write concise, natural, and engaging LinkedIn messages.",
          "Good understanding of B2B sales and lead generation.",
          "Strong research and organizational skills.",
          "Comfortable working with outreach targets and performance metrics.",
          "Familiarity with CRM, LinkedIn Sales Navigator, or other prospecting tools is a plus.",
          "Self-motivated and comfortable working independently.",
          "Willingness to learn about software, technology, and Infeniti's services.",
        ],
      },
      { h: "Ownership" },
      {
        p: "You'll take ownership of the LinkedIn outreach pipeline, from prospect research and list building to messaging, follow-ups, tracking, and optimization.",
      },
      {
        p: "You'll be expected to learn from the results and improve the process over time rather than simply follow a fixed outreach script.",
      },
    ],
  },
];

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug);
}
