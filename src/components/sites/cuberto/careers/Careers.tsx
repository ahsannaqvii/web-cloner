import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Footer, Outro } from "../Footer";
import { InView } from "../InView";
import { SplitReveal } from "../SplitReveal";
import { Container, CtaButton } from "../ui";
import { FeedbackCarousel } from "../about/FeedbackCarousel";
import { Caption, DrawDivider, Header, Splitshow } from "../about/parts";
import a from "../about/About.module.css";
import { benefits, careerPhotos, careers, employeeTestimonials, jobs, values } from "./content";
import { JobList } from "./JobList";
import s from "./Careers.module.css";

/** infeniti.io/career's content in the About page's design: values, benefits, open roles, team voices. */
export function Careers() {
  return (
    <>
      <section className={a.tophead}>
        <Container>
          <SplitReveal as="h1" className={a.title}>
            {careers.title[0]}
            <br className={a.desktopBreak} /> {careers.title[1]}
          </SplitReveal>
          <SplitReveal className={a.lead}>
            <p>{careers.lead}</p>
          </SplitReveal>
          <div className={s.heroAction}>
            <CtaButton href="#openings" size="md">
              See open roles
            </CtaButton>
          </div>
        </Container>
      </section>

      <Splitshow pair={careerPhotos[0]} />

      <section className={a.overview}>
        <Container size="lg">
          <div className={a.grid}>
            <div className={a.left}>
              <Caption as="h2">{careers.aboutCaption}</Caption>
            </div>
            <div className={a.right}>
              <SplitReveal className={a.text}>
                <p>{careers.about}</p>
              </SplitReveal>
            </div>
          </div>
        </Container>
      </section>

      <section className={s.values}>
        <Container size="lg">
          <Header className={cn(a.header, s.valuesHeader)}>{careers.valuesHeader}</Header>
          <InView as="div" className={s.valueGrid} shownClassName={s.valueGridShown}>
            {values.map((v, i) => (
              <div key={v.title} className={s.value} style={{ "--i": i } as CSSProperties}>
                <span className={s.valueNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={s.valueTitle}>{v.title}</h3>
                <p className={s.valueText}>{v.text}</p>
              </div>
            ))}
          </InView>
        </Container>
      </section>

      <section className={a.overview}>
        <Container size="lg">
          <Header className={a.header}>{careers.whyHeader}</Header>
          <DrawDivider className={a.divider} />
          <div className={a.grid}>
            <div className={cn(a.left, a.leftStrong)}>
              <Caption>
                {careers.whyCaption[0]}
                <br />
                {careers.whyCaption[1]}
              </Caption>
            </div>
            <div className={a.right}>
              <SplitReveal className={a.text}>
                <p>{careers.whyLead}</p>
              </SplitReveal>
              <InView as="div" className={s.benefits} shownClassName={s.benefitsShown}>
                {benefits.map((b, i) => (
                  <div key={b.title} className={s.benefit} style={{ "--i": i } as CSSProperties}>
                    <h3 className={s.benefitTitle}>{b.title}</h3>
                    <p className={s.benefitText}>{b.text}</p>
                  </div>
                ))}
              </InView>
            </div>
          </div>
        </Container>
      </section>

      <Splitshow pair={careerPhotos[1]} />

      <section className={s.openings} id="openings">
        <Container size="lg">
          <Header className={a.header}>{careers.openingsHeader}</Header>
          <div className={a.grid}>
            <div className={a.left}>
              <Caption as="h2">{careers.openingsCaption}</Caption>
            </div>
            <div className={a.right}>
              <SplitReveal className={a.text}>
                <p>{careers.openingsLead}</p>
              </SplitReveal>
            </div>
          </div>
          <JobList jobs={jobs} />
        </Container>
      </section>

      <section className={a.feedback}>
        <Container size="lg">
          <DrawDivider className={a.divider} />
          <div className={a.grid}>
            <div className={a.left}>
              <Caption as="h2">
                {careers.testimonialsCaption[0]}
                <br className={a.desktopBreak} /> {careers.testimonialsCaption[1]}
              </Caption>
            </div>
            <div className={a.right}>
              <FeedbackCarousel items={employeeTestimonials} />
            </div>
          </div>
        </Container>
      </section>

      <Outro header="Have a business problem worth solving?" text="Tell us what you're building, or what isn't working." />
      <Footer />
    </>
  );
}
