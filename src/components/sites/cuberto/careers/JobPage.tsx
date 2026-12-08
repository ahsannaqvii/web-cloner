import Link from "next/link";
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { ROUTES } from "../content";
import { Footer, Outro } from "../Footer";
import { SplitReveal } from "../SplitReveal";
import { Container, CtaButton } from "../ui";
import { Caption, DrawDivider, Header } from "../about/parts";
import a from "../about/About.module.css";
import { ApplyForm } from "./ApplyForm";
import { jobs, type Block, type Job } from "./content";
import { JobList, JobTags } from "./JobList";
import s from "./Careers.module.css";

function Body({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => (
    <Fragment key={i}>
      {"h" in b && <h2 className={s.bodyHeading}>{b.h}</h2>}
      {"p" in b && <p>{b.p}</p>}
      {"q" in b && <blockquote className={s.bodyQuote}>{b.q}</blockquote>}
      {"ul" in b && (
        <ul className={s.bodyList}>
          {b.ul.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </ul>
      )}
    </Fragment>
  ));
}

/** infeniti.io/career/<slug>: the role, its full description, the application form and other roles. */
export function JobPage({ job }: { job: Job }) {
  const others = jobs.filter((j) => j.slug !== job.slug);
  return (
    <>
      <section className={s.jobHead}>
        <Container size="lg">
          <Link href={`${ROUTES.career}#openings`} className={s.back}>
            <svg viewBox="0 0 16 16" aria-hidden>
              <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M14 8H2.5M7.5 3 2.5 8l5 5" />
            </svg>
            All openings
          </Link>
          <SplitReveal as="h1" className={s.jobHeadTitle}>
            {job.title}
          </SplitReveal>
          <div className={s.jobHeadRow}>
            <div className={s.jobHeadMeta}>
              <JobTags job={job} />
            </div>
            <CtaButton href="#apply" fill size="md">
              Apply now
            </CtaButton>
          </div>
        </Container>
      </section>

      <section className={s.description}>
        <Container size="lg">
          <DrawDivider className={a.divider} />
          <div className={a.grid}>
            <div className={a.left}>
              <div className={s.aside}>
                <Caption as="h2">About the role</Caption>
                <dl className={s.facts}>
                  <div>
                    <dt>Location</dt>
                    <dd>{job.location}</dd>
                  </div>
                  <div>
                    <dt>Type</dt>
                    <dd>{job.type}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className={a.right}>
              <div className={cn(a.text, s.body)}>
                <Body blocks={job.body} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ApplyForm role={job.title} />

      {others.length > 0 && (
        <section className={s.openings}>
          <Container size="lg">
            <Header className={a.header}>Other open roles</Header>
            <JobList jobs={others} />
          </Container>
        </section>
      )}

      <Outro header="Have a business problem worth solving?" text="Tell us what you're building, or what isn't working." />
      <Footer />
    </>
  );
}
