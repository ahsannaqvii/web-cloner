import { RevealHeading } from "./RevealHeading";
import { CALENDLY, INFENITI, ROUTES, footerNav, socials } from "./content";
import { Container, CtaButton, Roll, RoundButton, SmartLink } from "./ui";
import s from "./Footer.module.css";

function SocialIcon({ name }: { name: (typeof socials)[number]["name"] }) {
  if (name === "Facebook")
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"
        />
      </svg>
    );
  if (name === "LinkedIn")
    return (
      <svg viewBox="0 0 32 30.48" aria-hidden>
        <path
          fill="currentColor"
          d="M32 18.72v11.76h-7V19.59c0-2.83-1-4.59-3.45-4.59a3.1 3.1 0 0 0-3.26 2.39 3.24 3.24 0 0 0-.22 1.53v11.56h-7V10h7v2.83a7 7 0 0 1 6.09-3.48c4.57.01 7.84 3.06 7.84 9.37zM3.92 0C1.52 0 0 1.52 0 3.48A3.5 3.5 0 0 0 3.7 7c2.4 0 3.92-1.56 3.92-3.52A3.37 3.37 0 0 0 3.92 0zM.44 30.48h7V10h-7z"
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** OutroSection: closing call to action over the blurred background (defaults: the homepage copy). */
export function Outro({
  header = "Have a product to build or rethink?",
  text = "Tell us where the product is today, what you are trying to achieve and what is getting in the way.",
}: {
  header?: string;
  text?: string;
}) {
  return (
    <section className={s.outro}>
      <div className={s.outroBg} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sites/cuberto/outro-bg.jpg" alt="" loading="lazy" />
      </div>
      <Container className={s.outroContent}>
        <RevealHeading className={s.outroHeader} text={header} />
        <p className={s.outroText}>{text}</p>
        <div className={s.outroAction}>
          <CtaButton href={ROUTES.contact} fill inverse size="md">
            Get in touch
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}

/** Site footer: contact pills, offices, nav, legal and socials. */
export function Footer() {
  return (
    <footer className={s.footer}>
      <Container>
        <div className={s.footerGrid}>
          <div className={s.locations}>
            <div>
              <div className={s.locationAction}>
                <CtaButton href={ROUTES.contact} inverse size="sm">
                  Contact Now
                </CtaButton>
              </div>
              <p className={s.locationCaption}>Countries covered</p>
              <p className={s.locationAddress}>KSA · US · UK · PAK</p>
            </div>
            <div>
              <div className={s.locationAction}>
                <CtaButton href={CALENDLY} inverse size="sm">
                  Book A Consultation
                </CtaButton>
              </div>
              <p className={s.locationCaption}>Discovery call</p>
              <p className={s.locationAddress}>Talk to our team</p>
            </div>
          </div>
          <nav className={s.navs} aria-label="Footer">
            {footerNav.map((n) => (
              <SmartLink key={n.title} href={n.href} className={s.nav}>
                <Roll text={n.title} />
              </SmartLink>
            ))}
          </nav>
        </div>
        <div className={s.bgrid}>
          <div className={s.legal}>
            <a href={`${INFENITI}/privacy-policy`} target="_blank" rel="noopener noreferrer" className={s.legalLink}>
              Privacy Policy
            </a>
            <span className={s.copy}>© 2026 Infeniti</span>
          </div>
          <div className={s.socials}>
            {socials.map((so) => (
              <RoundButton key={so.name} href={so.href} label={so.name}>
                <SocialIcon name={so.name} />
              </RoundButton>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
