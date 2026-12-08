"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { hasEntered } from "../InView";
import { SplitReveal } from "../SplitReveal";
import { Container, SmartLink } from "../ui";
import { projects } from "./content";
import { afterUncover } from "../PageTransition";
import s from "./Projects.module.css";

const STAGGER = 0.1; // s between cards that enter the viewport together

/**
 * Cards rise 70px (2s expo.out) and fade in (1s) once they scroll into view. Cards entering in the
 * same observer callback are staggered 0.1s apart, like GSAP's ScrollTrigger.batch on the source.
 */
function useBatchReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    return afterUncover(() => {
      const io = new IntersectionObserver((entries) => {
        entries
          .filter(hasEntered)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => items.indexOf(a) - items.indexOf(b))
          .forEach((item, i) => {
            item.style.setProperty("--delay", `${(i * STAGGER).toFixed(2)}s`);
            item.classList.add(s.itemShown);
            io.unobserve(item);
          });
      });
      items.forEach((item) => io.observe(item));
      return () => io.disconnect();
    });
  }, [root]);
}

/** Cover that cross-fades to its looping video on hover (pointer devices), like the homepage cards. */
function ProjectCard({ project: p }: { project: (typeof projects)[number] }) {
  const video = useRef<HTMLVideoElement>(null);
  const play = () => {
    const v = video.current;
    if (!v || !matchMedia("(pointer: fine)").matches) return;
    v.currentTime = 0;
    void v.play().catch(() => {});
  };
  const stop = () => video.current?.pause();

  return (
    <SmartLink
      href={p.href}
      className={s.card}
      data-cursor="icon"
      onPointerEnter={play}
      onPointerLeave={stop}
    >
      <span className={s.preview}>
        <span className={cn(s.media, s.mediaImage)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.img} alt={p.caption} loading="lazy" />
        </span>
        <span className={cn(s.media, s.mediaVideo)}>
          <video ref={video} src={p.video} muted loop playsInline preload="none" />
        </span>
      </span>
      <span className={s.caption}>
        <b>{p.name}</b> – {p.caption}
      </span>
    </SmartLink>
  );
}

/** cuberto.com/projects layout with infeniti.io/work's projects: heading and the project grid. */
export function Projects() {
  const list = useRef<HTMLDivElement>(null);

  // The heading belongs to the page-enter timeline on the source, so it plays on load whatever the
  // scroll position.
  const [entered, setEntered] = useState(false);
  useEffect(
    () =>
      afterUncover(() => {
        const raf = requestAnimationFrame(() => setEntered(true));
        return () => cancelAnimationFrame(raf);
      }),
    [],
  );

  useBatchReveal(list);

  return (
    <section className={s.section}>
      <Container size="lg">
        <div className={s.header}>
          <SplitReveal as="h1" stagger={0.1} shown={entered}>
            Our best works
          </SplitReveal>
        </div>

        <div ref={list} className={s.items}>
          {projects.map((p) => (
            <div key={p.slug} className={s.item} data-card>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
