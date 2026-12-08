"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SplitReveal } from "../SplitReveal";
import { Container } from "../ui";
import s from "./Timeline.module.css";

type Milestone = { year: string; title?: string; text: string };
type Pt = { x: number; y: number };

/**
 * History timeline, after infeniti.io/about's "The Root of Our Success" section: milestones
 * alternate left and right (stacked on phones), joined by a winding line that draws as the page
 * scrolls. Each milestone lights up, with its numbered dot, once the line reaches it.
 */
export function Timeline({
  title,
  items,
}: {
  title: string;
  items: readonly Milestone[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const [geo, setGeo] = useState<{ w: number; h: number; d: string; dots: Pt[] } | null>(null);
  const [reached, setReached] = useState(-1);

  // Lay the line out through a dot beside each year; redo it whenever the track resizes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const desktop = matchMedia("(width >= 768px)").matches;
      const dots = Array.from(el.querySelectorAll<HTMLElement>("[data-year]")).map((year) => {
        const r = year.getBoundingClientRect();
        return { x: desktop ? box.width / 2 : 10, y: r.top - box.top + r.height / 2 };
      });
      if (!dots.length) return;
      // Winding line: each segment bows out to alternate sides between dots.
      const swing = desktop ? box.width * 0.11 : 0;
      let d = `M ${dots[0].x} 0 L ${dots[0].x} ${dots[0].y}`;
      dots.slice(1).forEach((p, i) => {
        const prev = dots[i];
        const side = i % 2 === 0 ? 1 : -1;
        const span = p.y - prev.y;
        d += ` C ${prev.x + side * swing} ${prev.y + span * 0.35}, ${p.x - side * swing} ${p.y - span * 0.35}, ${p.x} ${p.y}`;
      });
      const last = dots[dots.length - 1];
      d += ` L ${last.x} ${box.height}`;
      setGeo((g) => (g && g.d === d && g.w === box.width && g.h === box.height ? g : { w: box.width, h: box.height, d, dots }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Draw the line with the scroll. Its tip eases toward the point on the curve level with 60% of
  // the viewport (by distance along the path, so it stays true through the bends), a glowing head
  // rides the tip, and each milestone lights up the moment the line touches its dot.
  useEffect(() => {
    const el = track.current;
    const line = path.current;
    const head = tip.current;
    if (!el || !line || !head || !geo) return;
    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`;

    // Path length at evenly spaced samples; y only grows along the path, so it can be searched.
    const N = 400;
    const ys = new Float32Array(N + 1);
    for (let i = 0; i <= N; i++) ys[i] = line.getPointAtLength((len * i) / N).y;
    const lengthAtY = (y: number) => {
      if (y <= ys[0]) return 0;
      if (y >= ys[N]) return len;
      let lo = 0;
      let hi = N;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] < y) lo = mid;
        else hi = mid;
      }
      const f = (y - ys[lo]) / (ys[hi] - ys[lo] || 1);
      return (len * (lo + f)) / N;
    };
    const dotLens = geo.dots.map((dot) => lengthAtY(dot.y));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let shown = -1;
    let lastReached = -2;
    const target = () => lengthAtY(window.innerHeight * 0.6 - el.getBoundingClientRect().top);
    const paint = (at: number) => {
      line.style.strokeDashoffset = `${len - at}`;
      const pt = line.getPointAtLength(at);
      head.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
      head.style.opacity = at > 1 && at < len - 1 ? "1" : "0";
      const r = dotLens.reduce((n, l, i) => (l <= at + 0.5 ? i : n), -1);
      if (r !== lastReached) setReached((lastReached = r));
    };
    const tick = () => {
      const goal = target();
      shown = shown < 0 || still ? goal : shown + (goal - shown) * 0.14;
      if (Math.abs(goal - shown) < 0.5) shown = goal;
      paint(shown);
      raf = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [geo]);

  return (
    <section className={s.section} id="history">
      <Container size="lg">
        <div className={s.head}>
          <SplitReveal as="h2" className={s.title} stagger={0.08}>
            {title}
          </SplitReveal>
        </div>

        <div ref={track} className={s.track}>
          {geo && (
            <svg className={s.svg} width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden>
              <path d={geo.d} className={s.lineBase} />
              <path ref={path} d={geo.d} className={s.lineDrawn} />
            </svg>
          )}
          <span ref={tip} className={s.tip} aria-hidden />
          {geo?.dots.map((dot, i) => (
            <span
              key={i}
              className={cn(s.dot, i <= reached && s.dotOn)}
              style={{ left: dot.x, top: dot.y }}
              aria-hidden
            >
              <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
            </span>
          ))}

          <ol className={s.items}>
            {items.map((m, i) => (
              <li key={m.year} className={cn(s.item, i % 2 === 1 && s.itemLeft, i <= reached && s.itemOn)}>
                <span className={s.year} data-year>
                  {m.year}
                </span>
                {m.title && <h3 className={s.itemTitle}>{m.title}</h3>}
                <p className={s.text}>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
