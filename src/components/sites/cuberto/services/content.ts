import type { Block, Inline, OverviewSection } from "../cases/content";
import data from "./services.json";

export type IntroSection = { type: "intro"; bg: string; title: Inline[]; text: Block[] };
export type BentoSection = {
  type: "bento";
  header: string;
  items: { lg: boolean; title: string; text: Block[]; img: string }[];
};
export type LogoreelSection = {
  type: "logoreel";
  header: string;
  logos: { src: string; alt: string; project?: string }[];
};
export type StackedSection = {
  type: "stacked";
  header: string;
  /** `logo` is the client's SVG markup from the source page. */
  items: { logo: string; title: string; text: Block[]; img: string }[];
};
export type QuickContactSection = { type: "quickcontact"; header: string; bg: string };
export type FeatureSection = { type: "feature"; header: string; items: { title: string; text: Block[]; bg: string }[] };
export type SummarySection = {
  type: "summary";
  header: Inline[];
  items?: { icon: string; motion: "spin" | "spinReverse" | "stroke"; title: string; text: Block[] }[];
  testimonials?: { text: string; logo: string }[];
};
export type FaqSection = { type: "faq"; header: string; items: { q: string; a: Block[] }[] };
export type OutroSection = { type: "outro"; header: string; text: string };

export type ServiceSection =
  | IntroSection
  | BentoSection
  | OverviewSection
  | LogoreelSection
  | StackedSection
  | QuickContactSection
  | FeatureSection
  | SummarySection
  | FaqSection
  | OutroSection;

export type Service = { slug: string; metaTitle: string; metaDescription: string; sections: ServiceSection[] };

/**
 * The four cuberto.com service pages, generated from the source by scripts/cuberto-services.py.
 * Images live in public/sites/cuberto/services/.
 */
export const services = data as Service[];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Plain text of parsed blocks (feature and FAQ texts are simple paragraphs). */
export function plainParagraphs(blocks: Block[]): string[] {
  const text = (nodes: Inline[]): string =>
    nodes.map((n) => (typeof n === "string" ? n : "br" in n ? " " : text(n.children))).join("");
  return blocks.flatMap((b) => ("p" in b ? [text(b.p).trim()] : b.ul.map((li) => text(li).trim())));
}
