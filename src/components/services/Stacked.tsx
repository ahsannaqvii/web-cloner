"use client";

import { useEffect, useRef } from "react";
import { SplitReveal } from "../SplitReveal";
import { Container } from "../ui";
import { renderBlocks } from "../cases/Rich";
import type { StackedSection } from "./content";
import s from "./Service.module.css";

/**
 * StackedSection ("Selected work"): on desktop the header and cards stick at 15vh and stack. As each
 * card (but the last) goes from its natural top at 15% of the viewport to its natural bottom
 * leaving the top, it scales 1 → .9 and its box fades to .5; the header fades out over ~15vh once
 * it sticks. Same scrub ranges as the source's ScrollTriggers.
 */
export function Stacked({ section }: { section: StackedSection }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mq = matchMedia("(width >= 768px)");
    const header = el.querySelector<HTMLElement>("[data-stacked-header]");
    const list = el.querySelector<HTMLElement>("[data-stacked-items]");
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-stacked-item]"));
    let raf = 0;

    const reset = () => {
      if (header) header.style.opacity = "";
      items.forEach((it) => {
        it.style.transform = "";
        (it.firstElementChild as HTMLElement).style.opacity = "";
      });
    };

    const update = () => {
      raf = 0;
      if (!mq.matches || !list || !header) return reset();
      const vh = window.innerHeight;
      const y = window.scrollY;
      const stick = vh * 0.15;
      // Natural (un-stuck) document positions: the list's top plus each card's slot in the grid.
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      const headerTop = el.getBoundingClientRect().top + y + parseFloat(getComputedStyle(el).paddingTop);
      const hp = Math.min(1, Math.max(0, (y - (headerTop - stick)) / stick));
      header.style.opacity = String(1 - hp);

      const firstTop = headerTop + header.offsetHeight + parseFloat(getComputedStyle(header).marginBottom);
      let top = firstTop;
      items.forEach((it, i) => {
        const h = it.offsetHeight;
        if (i < items.length - 1) {
          const p = Math.min(1, Math.max(0, (y - (top - stick)) / (stick + h)));
          it.style.transform = `scale(${(1 - 0.1 * p).toFixed(4)})`;
          (it.firstElementChild as HTMLElement).style.opacity = (1 - 0.5 * p).toFixed(3);
        }
        top += h + gap;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
      reset();
    };
  }, []);

  return (
    <section ref={root} className={s.stacked}>
      <div className={s.stackedFill} aria-hidden />
      <div className={s.stackedContent}>
        <Container size="lg">
          <div className={s.stackedMain}>
            <div className={s.stackedHeader} data-stacked-header>
              <SplitReveal as="h2">{section.header}</SplitReveal>
            </div>
            <div className={s.stackedItems} data-stacked-items>
              {section.items.map((it) => (
                <div key={it.title} className={s.stackedItem} data-stacked-item>
                  <div className={s.box}>
                    <div className={s.boxLeft}>
                      <div className={s.boxHead}>
                        {/* Client logo SVG, verbatim from the source page (trusted, generated data). */}
                        <div className={s.logo} dangerouslySetInnerHTML={{ __html: it.logo }} />
                        <div className={s.dot} />
                        <div className={s.boxTitle}>
                          <h3>{it.title}</h3>
                        </div>
                      </div>
                      <div className={s.boxText}>{renderBlocks(it.text)}</div>
                    </div>
                    <div>
                      <div className={s.cover}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={it.img} alt="" loading="lazy" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
