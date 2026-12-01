import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { RevealHeading } from "./RevealHeading";
import { ROUTES, home, logos, testimonials, workColumns } from "./content";
import { SplitReveal } from "./SplitReveal";
import { Container, CtaButton, SmartLink } from "./ui";
import { WorkCard } from "./WorkCard";
import s from "./Middle.module.css";

export type Logo = { src: string; name: string; href?: string };

/** LogoreelSection: a grid of client logos (4 across on desktop by default); logos with a case study link to it. */
export function LogoReel({ header, items, columns = 4 }: { header: string; items: Logo[]; columns?: 3 | 4 }) {
  return (
    <section className={s.logoreel}>
      <Container size="lg">
        <SplitReveal as="h2" className={s.logoHeader}>
          {header}
        </SplitReveal>
        <div className={cn(s.logos, columns === 3 && s.logosThree)}>
          {items.map((l) => {
            // eslint-disable-next-line @next/next/no-img-element
            const img = <img src={l.src} alt={`${l.name} logo`} width={300} height={126} loading="lazy" />;
            return l.href ? (
              <SmartLink key={l.name} href={l.href} className={s.logo} data-cursor="icon">
                <span className={s.logoImg}>{img}</span>
              </SmartLink>
            ) : (
              <div key={l.name} className={s.logo}>
                <span className={s.logoImg}>{img}</span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/** Signed either with a company logo (service pages) or with the client's name and role. */
export type Testimonial = { text: string } & (
  | { logoSrc: string; logo: string; name?: never; role?: never }
  | { name: string; role: string; logoSrc?: never; logo?: never }
);

/** SummarySection testimonials: quote cards fanned out, straightening on hover. */
export function Testimonials({
  header,
  items,
  fill = false,
}: {
  header: ReactNode;
  items: Testimonial[];
  /** White rounded fill over a dark section above (homepage). */
  fill?: boolean;
}) {
  return (
    <section className={cn(s.summary, fill && s.fillSection)}>
      {fill && <div className={s.fillBg} aria-hidden />}
      <Container size="lg" className={s.content}>
        <SplitReveal as="h2" className={cn(s.header, s.center)} stagger={0.2}>
          {header}
        </SplitReveal>
        <div className={s.testimonials}>
          {items.map((t) => (
            <figure key={t.name ?? t.logo} className={s.testimonial}>
              <span className={s.quotes} aria-hidden />
              <blockquote className={s.quote}>{t.text}</blockquote>
              <span className={s.divider} aria-hidden />
              {t.name !== undefined ? (
                <figcaption>
                  <span className={s.name}>{t.name}</span>
                  <span className={s.role}>{t.role}</span>
                </figcaption>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={s.testimonialLogo} src={t.logoSrc} alt={`${t.logo} logo`} loading="lazy" />
              )}
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** LogoreelSection + "Selected work" (inverse) + "Trusted by our clients". */
export function Middle() {
  return (
    <>
      <LogoReel header={home.logosHeader} items={logos} columns={3} />

      <section className={cn(s.summary, s.inverse, s.joined)}>
        <div className={s.fillBg} aria-hidden />
        <Container size="lg" className={s.content}>
          <RevealHeading className={s.header} text="Selected work" />
          <div className={s.cards}>
            {workColumns.map((col, ci) => (
              <div key={ci} className={s.col}>
                {col.map((w) => (
                  <WorkCard key={w.slug + ci} {...w} />
                ))}
              </div>
            ))}
          </div>
          <div className={s.more}>
            <CtaButton href={ROUTES.projects} inverse>
              View all projects
            </CtaButton>
          </div>
        </Container>
      </section>

      <Testimonials header="Trusted by our clients" items={testimonials} fill />
    </>
  );
}
