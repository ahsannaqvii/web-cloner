import { services as navServices } from "../content";
import type { Service } from "./content";

const A = "/sites/cuberto/services";

/** The local service page each Infeniti service links to (same mapping as the navbar dropdown). */
const hrefFor = (title: string) => navServices.find((s) => s.title === title)?.href;

/**
 * /services: infeniti.io/service's content laid out with the Cuberto service-page sections.
 * Left out because the layout has no place for them: the hero's "From Problem to Product" eyebrow
 * and second button, each service's category label and "/projects done" count, the two section
 * subheadings and the "How We Process Our Work" caption. Images are Cuberto's service artwork.
 */
export const servicesOverview: Service = {
  slug: "",
  metaTitle: "Service - Building Software Around Your Business",
  metaDescription:
    "Infeniti builds custom enterprise software for complex businesses that have outgrown standard solutions. Combining product thinking, engineering, and business understanding, we create technology designed around your operations and built for long-term growth.",
  sections: [
    {
      type: "intro",
      bg: `${A}/bg.tR4z3dpu_ZSQ1B3.webp`,
      title: ["Software for Problems, Generic Tools Can't Solve."],
      text: [
        {
          p: [
            "From custom business software to automation and AI, we build purpose-built systems around complex workflows and operational requirements.",
          ],
        },
      ],
    },
    {
      type: "bento",
      header: "Solutions Tailored for Your Growth",
      items: [
        {
          lg: true,
          title: "Web & Application Development",
          text: [
            {
              p: [
                "We design and build custom web and mobile applications around complex business workflows, operational requirements, and long-term growth.",
              ],
            },
          ],
          img: `${A}/1.DzLMAKC-_ZUn1oG.webp`,
          href: hrefFor("Web and Application Development"),
        },
        {
          lg: false,
          title: "SaaS Development",
          text: [
            {
              p: [
                "Purpose-built SaaS platforms engineered around your business model, users, integrations, and long-term product roadmap.",
              ],
            },
          ],
          img: `${A}/2.3XSJIi3r_knFaV.webp`,
          href: hrefFor("Custom SaaS Development"),
        },
        {
          lg: false,
          title: "MVP Development",
          text: [
            {
              p: [
                "Turn a product idea into a focused, market-ready MVP designed to validate assumptions, engage real users, and provide a foundation for what comes next.",
              ],
            },
          ],
          img: `${A}/3.ZmnMEiic_Z2dvSQh.webp`,
          href: hrefFor("MVP Development"),
        },
        {
          lg: true,
          title: "AI Solutions & Automations",
          text: [
            {
              p: [
                "Streamline your workflows and nurture leads around the clock with intelligent, personalized communication systems.",
              ],
            },
          ],
          img: `${A}/4.C72NAODK_PigxT.webp`,
          href: hrefFor("AI Solutions & Automations"),
        },
      ],
    },
    {
      type: "feature",
      header: "How we Turn Idea into impact",
      items: [
        {
          title: "Understand the Problem",
          text: [
            {
              p: [
                "We get to the heart of your workflows, requirements, and constraints before deciding what should be built.",
              ],
            },
          ],
          bg: `${A}/11.CynirqW8_plnIS.webp`,
        },
        {
          title: "Define the Product",
          text: [
            {
              p: [
                "We turn business requirements into a clear product direction, shaping the right workflows, experience, and technical approach.",
              ],
            },
          ],
          bg: `${A}/12.78TrIbj-_OADf4.webp`,
        },
        {
          title: "Built & Evolve",
          text: [
            {
              p: [
                "We engineer dependable software, integrate it into your operations, and continue evolving it as your business grows.",
              ],
            },
          ],
          bg: `${A}/13.B_Y-SfSw_Z2lhvj6.webp`,
        },
      ],
    },
    {
      type: "faq",
      header: "FAQ",
      items: [
        {
          q: "When should we consider custom software instead of SaaS?",
          a: [
            {
              p: [
                "Custom software makes sense when standard tools no longer fit your workflows, require constant workarounds, or limit how the business operates. We assess the business case first and recommend custom development only where it creates clear long-term value.",
              ],
            },
          ],
        },
        {
          q: "How long does it take to build an MVP?",
          a: [
            {
              p: [
                "Our MVP development process runs in six steps: discovery, architecture planning, sprint-based development, quality assurance, launch, and iteration. We complete this entire cycle in 8 to 12 weeks. Every step is mapped out before we write a single line of code.",
              ],
            },
          ],
        },
        {
          q: "Can Infeniti integrate with software we already use?",
          a: [
            {
              p: [
                "Yes. We start by mapping the systems already critical to your operations and identifying how data needs to move between them. From ERPs and CRMs to payment platforms, internal databases, and third-party APIs, integrations are designed as part of the system architecture.",
              ],
            },
          ],
        },
        {
          q: "Who owns the software you build?",
          a: [
            {
              p: [
                "The client owns the source code once the project is completed and final delivery has been made. We hand over the codebase, repositories, documentation, and agreed project assets, giving your team full control over the software going forward.",
              ],
            },
          ],
        },
        {
          q: "What happens if we stop working together?",
          a: [
            {
              p: [
                "We build so that another capable engineering team can take over without rebuilding the product from scratch. Code, repositories, infrastructure access, and technical documentation remain structured and transferable—long-term partnerships should come from value, not technical dependency.",
              ],
            },
          ],
        },
        {
          q: "How will our existing data be migrated to the new software?",
          a: [
            {
              p: [
                "We start by mapping the existing and target data models through ERDs, then define schema mappings, transformations, and migration rules. Data pipelines are built and tested for integrity before cutover, with reconciliation checks to ensure records move accurately between systems.",
              ],
            },
          ],
        },
      ],
    },
    {
      type: "outro",
      header: "Have a business problem worth solving?",
      text: "Tell us what you're building, or what isn't working.",
    },
  ],
};
