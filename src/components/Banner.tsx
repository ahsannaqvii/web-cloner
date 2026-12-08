import { ROUTES } from "./content";
import { CtaButton, Container, SmartLink } from "./ui";
import s from "./Top.module.css";

const V = "/sites/infeniti/banner";

/** Video banners (Cuberto's PreviewSection). Videos are built in video/cards ("Mvp", "Automation"). */
export const banners = {
  mvp: {
    title: "From Idea to MVP",
    text: "A focused, market-ready product in 8 to 12 weeks, built to validate fast without overbuilding.",
    href: `${ROUTES.services}/ux-ui-design`, // MVP Development
    video: `${V}/idea-to-mvp.mp4`,
    poster: `${V}/idea-to-mvp.jpg`,
  },
  ai: {
    title: "AI Solutions & Automations",
    text: "Intelligent systems that streamline your workflows and keep work moving around the clock.",
    href: `${ROUTES.services}/creative-development`, // AI Solutions & Automations
    video: `${V}/ai-automation.mp4`,
    poster: `${V}/ai-automation.jpg`,
  },
};

export type BannerId = keyof typeof banners;

/**
 * Rounded video banner with a heading, a line of text and a button; the whole banner is a link.
 * `href`/`cta` override the banner's own link and the "Explore" label.
 */
export function Banner({ id, href, cta = "Explore" }: { id: BannerId; href?: string; cta?: string }) {
  const b = banners[id];
  const link = href ?? b.href;
  return (
    <section className={s.preview}>
      <Container>
        <div className={s.main}>
          <div className={s.media}>
            <video src={b.video} poster={b.poster} autoPlay loop muted playsInline preload="metadata" />
          </div>
          <div className={s.content}>
            <div className={s.info}>
              <h2 className={s.header}>{b.title}</h2>
              <p className={s.previewText}>{b.text}</p>
            </div>
            <div className={s.action}>
              <CtaButton href={link} fill inverse size="md">
                {cta}
              </CtaButton>
            </div>
          </div>
          <SmartLink className={s.link} href={link} aria-label={b.title} />
        </div>
      </Container>
    </section>
  );
}
