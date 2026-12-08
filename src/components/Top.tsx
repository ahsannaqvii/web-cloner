import { RevealHeading } from "./RevealHeading";
import { Banner } from "./Banner";
import { home } from "./content";
import { Container } from "./ui";
import s from "./Top.module.css";

/** TopheadSection + PreviewSection + "What we do" OverviewSection. */
export function Top() {
  return (
    <>
      <section className={s.tophead}>
        <Container>
          <RevealHeading as="h1" className={s.title} text={home.title} />
          <p className={s.text}>{home.intro}</p>
        </Container>
      </section>

      {/* The homepage banner: "mvp" or "ai". */}
      <Banner id="mvp" />

      <section className={s.overview}>
        <Container size="lg">
          <div className={s.grid}>
            <div className={s.left}>
              <h2 className={s.caption}>{home.aboutCaption}</h2>
            </div>
            <div className={s.right}>
              <p className={s.overviewText}>{home.about}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
