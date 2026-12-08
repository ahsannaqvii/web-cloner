"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { features as homeFeatures } from "./content";
import { SplitReveal } from "./SplitReveal";
import { Container, MoreButton } from "./ui";
import s from "./Features.module.css";

type FeatureItem = { title: string; text: string; bg: string; href?: string; cta?: string };

/**
 * FeatureSection: cards that darken one after another as they scroll up (scroll-scrubbed on
 * desktop, one open card at a time on phones). Defaults to the homepage's services list.
 */
export function Features({ header, items = homeFeatures }: { header?: string; items?: FeatureItem[] }) {
  const list = useRef<HTMLDivElement>(null);

  // Desktop: the first card is always dark; each later card darkens and opens as it scrolls up
  // through the lower part of the viewport (scroll-scrubbed). Phones: cards toggle on tap, and
  // the first one starts open, as in the source's FeatureSection script.
  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-feature]"));
    const mq = matchMedia("(width >= 768px)");
    const open = new Set([0]);
    let raf = 0;
    const accordions = items.map((el) => el.querySelector<HTMLElement>("[data-accordion]"));
    const set = (el: HTMLElement, i: number, p: number, desktop: boolean) => {
      el.style.setProperty("--p", p.toFixed(3));
      el.classList.toggle(s.active, p > 0.5);
      // Desktop: later cards open with the scroll (0fr → 1fr), as the source's scrub does.
      const acc = accordions[i];
      if (acc) acc.style.gridTemplateRows = desktop ? `${p.toFixed(3)}fr` : "";
    };
    // Desktop keeps the list at its fully expanded height so the page doesn't jump as cards open.
    const measure = () => {
      root.style.height = "";
      accordions.forEach((acc) => acc && (acc.style.gridTemplateRows = ""));
      if (mq.matches) root.style.height = `${root.offsetHeight}px`;
    };
    const update = () => {
      raf = 0;
      if (!mq.matches) {
        items.forEach((el, i) => set(el, i, open.has(i) ? 1 : 0, false));
        return;
      }
      const vh = window.innerHeight;
      items.forEach((el, i) => {
        if (i === 0) return set(el, i, 1, true);
        const top = el.getBoundingClientRect().top;
        set(el, i, Math.min(1, Math.max(0, (vh * 0.68 - top) / (vh * 0.2))), true);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    const onClicks = items.map((el, i) => {
      const fn = () => {
        if (mq.matches) return;
        if (open.has(i)) open.delete(i);
        else open.add(i);
        update();
      };
      el.addEventListener("click", fn);
      return fn;
    });
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(raf);
      items.forEach((el, i) => el.removeEventListener("click", onClicks[i]));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onResize);
      root.style.height = "";
    };
  }, []);

  return (
    <section className={s.section}>
      <Container size="lg">
        {header && (
          <div className={s.header}>
            <SplitReveal as="h2">{header}</SplitReveal>
          </div>
        )}
        <div ref={list} className={s.items}>
          {items.map((f, i) => (
            <article
              key={f.title}
              // The first card is open from the first paint, as in the source markup.
              className={cn(s.item, i === 0 && s.active)}
              style={i === 0 ? ({ "--p": 1 } as CSSProperties) : undefined}
              data-feature
            >
              <div className={s.fill} aria-hidden />
              <div className={s.bg} aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.bg} alt="" width={600} height={374} loading="lazy" />
              </div>
              <div className={s.head}>
                <span className={s.num} aria-hidden />
                <h3 className={s.title}>{f.title}</h3>
              </div>
              <div className={s.accordion} data-accordion>
                <div className={s.content}>
                  <p className={s.text}>{f.text}</p>
                  {f.href && (
                    <div className={s.action}>
                      <MoreButton href={f.href}>{f.cta ?? "Explore"}</MoreButton>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
