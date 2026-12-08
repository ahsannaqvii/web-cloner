import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Banner } from "../Banner";
import { Faq } from "../Bottom";
import { ROUTES } from "../content";
import { Features } from "../Features";
import { Footer, Outro } from "../Footer";
import { InView } from "../InView";
import { LogoReel, Testimonials } from "../Middle";
import { SplitReveal } from "../SplitReveal";
import { Container, CtaButton, SmartLink } from "../ui";
import { SummaryList } from "../about/parts";
import { Overview } from "../cases/CaseStudy";
import { renderBlocks, renderInline } from "../cases/Rich";
import type { BentoSection, IntroSection, Service, ServiceSection } from "./content";
import { plainParagraphs } from "./content";
import { QuickContact } from "./QuickContact";
import { Stacked } from "./Stacked";
import s from "./Service.module.css";

function Intro({ section }: { section: IntroSection }) {
  return (
    <section className={s.intro}>
      <InView className={s.introBg} shownClassName={s.introBgShown}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={section.bg} alt="" />
      </InView>
      <div className={s.introContent}>
        <Container>
          <SplitReveal as="h1" className={s.introHeader} stagger={0.1}>
            {renderInline(section.title)}
          </SplitReveal>
          <SplitReveal className={s.introText}>{renderBlocks(section.text)}</SplitReveal>
          <InView className={s.introAction} shownClassName={s.introActionShown}>
            <CtaButton href={ROUTES.contact} fill inverse size="md">
              Get in touch
            </CtaButton>
          </InView>
        </Container>
      </div>
    </section>
  );
}

function Bento({ section }: { section: BentoSection }) {
  return (
    <section className={s.bento}>
      <Container size="lg">
        <SplitReveal as="h2" className={s.bentoHeader}>
          {section.header}
        </SplitReveal>
        <InView className={s.bentoItems} shownClassName={s.bentoItemsShown}>
          {section.items.map((it, i) => {
            const body = (
              <>
                <div className={s.bentoInfo}>
                  <div className={s.bentoTitle}>
                    <h3>{it.title}</h3>
                  </div>
                  <div className={s.bentoText}>{renderBlocks(it.text)}</div>
                </div>
                <div className={s.bentoMedia}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.img} alt="" loading="lazy" />
                </div>
              </>
            );
            const className = cn(s.bentoItem, it.lg && s.bentoLg, it.href && s.bentoLink);
            const style = { "--i": i } as CSSProperties;
            return it.href ? (
              <SmartLink key={it.title} href={it.href} className={className} style={style}>
                {body}
              </SmartLink>
            ) : (
              <div key={it.title} className={className} style={style}>
                {body}
              </div>
            );
          })}
        </InView>
      </Container>
    </section>
  );
}

/** Logo name from "/sites/cuberto/services/<name>.<hash>.svg" → "<name>". */
const logoName = (src: string) => src.split("/").pop()!.split(".")[0];

function SectionBlock({ section, next }: { section: ServiceSection; next?: ServiceSection }) {
  switch (section.type) {
    case "intro":
      return <Intro section={section} />;
    case "banner":
      return <Banner id={section.banner} href={section.href} cta={section.cta} />;
    case "bento":
      return <Bento section={section} />;
    case "overview":
      // On the source the logo reel keeps its top margin after a grid-less overview (its script
      // sits between them); other sections lose it.
      return <Overview o={{ ...section, keepNextMargin: next?.type === "logoreel" }} />;
    case "logoreel":
      return (
        <LogoReel
          header={section.header}
          items={section.logos.map((l) => ({
            src: l.src,
            name: l.alt.replace(/ logo$/, ""),
            href: l.project ? `${ROUTES.projects}/${l.project}` : undefined,
          }))}
        />
      );
    case "stacked":
      return <Stacked section={section} />;
    case "quickcontact":
      return <QuickContact section={section} />;
    case "feature":
      return (
        <Features
          header={section.header}
          items={section.items.map((it) => ({
            title: it.title,
            text: plainParagraphs(it.text).join(" "),
            bg: it.bg,
            href: it.href,
            cta: it.cta,
          }))}
        />
      );
    case "summary":
      if (section.testimonials) {
        return (
          <Testimonials
            header={renderInline(section.header)}
            items={section.testimonials.map((t) => ({ text: t.text, logoSrc: t.logo, logo: logoName(t.logo) }))}
          />
        );
      }
      return (
        <SummaryList
          header={renderInline(section.header)}
          items={(section.items ?? []).map((it) => ({
            key: it.title,
            // Line icons come verbatim from the source markup (trusted, generated data).
            icon: <span dangerouslySetInnerHTML={{ __html: it.icon }} />,
            motion: it.motion,
            title: it.title,
            text: renderBlocks(it.text),
          }))}
        />
      );
    case "faq":
      return <Faq header={section.header} items={section.items.map((f) => ({ q: f.q, a: plainParagraphs(f.a) }))} />;
    case "outro":
      return <Outro header={section.header} text={section.text} />;
  }
}

/** cuberto.com/services/<slug>: the service's sections, then the footer. */
export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      {service.sections.map((section, i) => (
        <SectionBlock key={i} section={section} next={service.sections[i + 1]} />
      ))}
      <Footer />
    </>
  );
}
