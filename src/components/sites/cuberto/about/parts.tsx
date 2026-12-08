import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Divider } from "../Divider";
import { InView } from "../InView";
import { SplitReveal } from "../SplitReveal";
import { Container } from "../ui";
import { Parallax } from "./Parallax";
import { PreviewFrame } from "./PreviewFrame";
import s from "./About.module.css";

/* Section building blocks shared by the About page and the case studies. */

/** Elastic divider that draws in from the left (scaleX 0 → 1, 3s expo.out) as it scrolls into view. */
export function DrawDivider({ className }: { className: string }) {
  return (
    <InView className={cn(className, s.draw)} shownClassName={s.drawShown}>
      <Divider />
    </InView>
  );
}

export type SplitImage = { src: string; src2x?: string; sm: boolean };

/** SplitshowSection: two photos side by side, the right one dropped lower; `sm` crops square. */
export function Splitshow({ pair }: { pair: readonly [SplitImage, SplitImage] }) {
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

/** PreviewSection: full-width rounded media with scroll parallax. `lg` crops taller on phones. */
export function Preview({ lg, children, overlay }: { lg?: boolean; children: ReactNode; overlay?: ReactNode }) {
  return (
    <section className={s.preview}>
      <Container>
        <PreviewFrame lg={lg}>
          <Parallax className={s.media}>{children}</Parallax>
          {overlay}
        </PreviewFrame>
      </Container>
    </section>
  );
}

/** Small uppercase caption; words rise 0.1s apart. */
export function Caption({ as = "h3", children }: { as?: "h2" | "h3"; children: ReactNode }) {
  return (
    <div className={s.caption}>
      <SplitReveal as={as} stagger={0.1}>
        {children}
      </SplitReveal>
    </div>
  );
}

/** Large section header; words spread over 0.6s (or `stagger` apart). */
export function Header({ className, stagger, children }: { className: string; stagger?: number; children: ReactNode }) {
  return (
    <div className={className}>
      <SplitReveal as="h2" stagger={stagger}>
        {children}
      </SplitReveal>
    </div>
  );
}

export type SummaryItem = {
  key: string;
  icon: ReactNode;
  motion: "spin" | "spinReverse" | "stroke";
  title: string;
  text: ReactNode;
};

/**
 * SummarySection list: a header, then rows of an animated line icon, a small caption hanging left
 * of the text column, and the text. `inverseFill` is the About page's black rounded block.
 */
export function SummaryList({
  id,
  header,
  items,
  variant = "plain",
}: {
  id?: string;
  header: ReactNode;
  items: SummaryItem[];
  variant?: "plain" | "inverseFill";
}) {
  const inverse = variant === "inverseFill";
  return (
    <section className={cn(s.summary, inverse && s.summaryFill, inverse && s.inverse)} id={id}>
      {inverse && <div className={cn(s.fill, s.fillJoined)} aria-hidden />}
      <div className={s.summaryContent}>
        <Container size="lg">
          <Header className={s.summaryHeader} stagger={0.2}>
            {header}
          </Header>
          {items.map((b) => (
            <div key={b.key}>
              <DrawDivider className={s.summaryDivider} />
              <div className={s.summaryGrid}>
                <div className={s.summaryLeft}>
                  <div className={cn(s.icon, s[b.motion])}>{b.icon}</div>
                </div>
                <div className={s.summaryRight}>
                  <div className={s.info}>
                    <div className={cn(s.summaryCaption, s.offset)}>
                      <h3>{b.title}</h3>
                    </div>
                    <SplitReveal className={s.summaryText}>{b.text}</SplitReveal>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
