import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Footer, Outro } from "../Footer";
import { InView } from "../InView";
import { SplitReveal } from "../SplitReveal";
import { Container } from "../ui";
import { testimonials } from "../content";
import { copy, counters, media, pillars, process, splitshows, timeline } from "./content";
import { FeedbackCarousel } from "./FeedbackCarousel";
import { BenefitIcon } from "./icons";
import { Parallax } from "./Parallax";
import { Timeline } from "./Timeline";
import { Caption, DrawDivider, Header, Preview, SummaryList } from "./parts";
import s from "./About.module.css";

function Splitshow({ pair }: { pair: (typeof splitshows)[number] }) {
  return (
    <section className={s.splitshow}>
      <Container size="lg">
        <div className={s.splitItems}>
          {pair.map((img, i) => (
            <div key={img.src} className={cn(s.col, i === 1 && s.colRight)}>
              <div className={cn(s.splitPreview, img.sm && s.splitSm)}>
                <Parallax className={s.splitMedia} shownClassName={s.splitMediaShown}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} srcSet={img.src2x && `${img.src2x} 2x`} alt="" loading="lazy" />
                </Parallax>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const feedback = testimonials.map((t) => ({
  name: t.name,
  company: t.role,
  text: t.text,
}));

/** cuberto.com/about layout and images, with infeniti.io/about's copy. */
export function About() {
  return (
    <>
      <section className={s.tophead}>
        <Container>
          <SplitReveal as="h1" className={s.title}>
            {copy.title[0]}
            <br />
            {copy.title[1]}
          </SplitReveal>
        </Container>
      </section>

      <Preview lg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.hero} alt="" />
      </Preview>

      <section className={s.overview} id="goal">
        <Container size="lg">
          <div className={s.grid}>
            <div className={s.left}>
              <Caption as="h2">{copy.aboutCaption}</Caption>
            </div>
            <div className={s.right}>
              <SplitReveal className={s.text}>
                <p>{copy.about}</p>
              </SplitReveal>
            </div>
          </div>
        </Container>
      </section>

      <Splitshow pair={splitshows[0]} />

      <section className={s.overview} id="advantage">
        <Container size="lg">
          <Header className={s.header}>{copy.pillarsHeader}</Header>
          <DrawDivider className={s.divider} />
          <div className={s.grid}>
            <div className={cn(s.left, s.leftStrong)}>
              <Caption>
                {copy.pillarsHeader2[0]}
                <br />
                {copy.pillarsHeader2[1]}
              </Caption>
            </div>
            <div className={s.right}>
              <SplitReveal className={s.text}>
                {pillars.map((p) => (
                  <p key={p.text}>{p.text}</p>
                ))}
              </SplitReveal>
              <InView className={s.counters} shownClassName={s.countersShown}>
                {counters.map((c, i) => (
                  <div key={c.title} className={s.counter} style={{ "--i": i } as CSSProperties}>
                    <span className={s.counterValue}>
                      {c.value}
                      {c.unit}
                    </span>
                    <div className={s.counterTitle}>{c.title}</div>
                  </div>
                ))}
              </InView>
            </div>
          </div>
        </Container>
      </section>

      <Preview>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.office} alt="" loading="lazy" />
      </Preview>
      <section className={s.feedback}>
        <Container size="lg">
          <DrawDivider className={s.divider} />
          <div className={s.grid}>
            <div className={s.left}>
              <Caption as="h2">
                Feedback from
                <br className={s.desktopBreak} /> our clients
              </Caption>
            </div>
            <div className={s.right}>
              <FeedbackCarousel items={feedback} />
            </div>
          </div>
        </Container>
      </section>

      <Splitshow pair={splitshows[1]} />

      <SummaryList
        id="process"
        variant="inverseFill"
        header={copy.processHeader}
        items={process.map((step) => ({
          key: step.title,
          icon: <BenefitIcon name={step.icon} />,
          motion: step.motion,
          title: step.title,
          text: <p>{step.text}</p>,
        }))}
      />

      <Timeline title={copy.historyTitle} items={timeline} />

      <Outro />
      <Footer />
    </>
  );
}
