import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import s from "./ui.module.css";

export function Container({ children, size, className }: { children: ReactNode; size?: "lg"; className?: string }) {
  return <div className={cn(s.container, size === "lg" && s.containerLg, className)}>{children}</div>;
}

export function Roll({ text }: { text: string }) {
  return (
    <span className={s.roll}>
      <span data-text={text}>{text}</span>
    </span>
  );
}

export function ext(href: string) {
  return /^https?:/.test(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
}

/** Client-side navigation for cloned local routes; a new tab for cuberto.com pages not cloned yet. */
export function SmartLink({ href, ...props }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a {...ext(href)} {...props} />;
}

export function CtaButton({
  href,
  submit,
  disabled,
  children,
  fill = false,
  inverse = false,
  size,
  icon,
  iconAfter = false,
  className,
}: {
  /** Link target; omit and pass `submit` to render a form submit button instead. */
  href?: string;
  submit?: boolean;
  disabled?: boolean;
  /** One label, or several that roll independently (e.g. "5.0", "Google"). */
  children: string | string[];
  fill?: boolean;
  inverse?: boolean;
  size?: "md" | "sm" | "xs";
  icon?: ReactNode;
  /** Put the icon after the labels (e.g. "Project ↗"). */
  iconAfter?: boolean;
  className?: string;
}) {
  const labels = typeof children === "string" ? [children] : children;
  const cls = cn(s.cta, fill && s.fill, inverse && s.inverse, size && s[size], className);
  const inner = (
    <>
      {!fill && <span className={s.border} aria-hidden />}
      <span className={s.ripple} aria-hidden>
        <span />
      </span>
      {icon && !iconAfter && (
        <span className={s.ctaIcon} aria-hidden>
          {icon}
        </span>
      )}
      {labels.map((label) => (
        <Roll key={label} text={label} />
      ))}
      {icon && iconAfter && (
        <span className={s.ctaIcon} aria-hidden>
          {icon}
        </span>
      )}
    </>
  );
  if (submit || href === undefined)
    return (
      <button type={submit ? "submit" : "button"} disabled={disabled} className={cls}>
        {inner}
      </button>
    );
  return (
    <SmartLink href={href} className={cls}>
      {inner}
    </SmartLink>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path fill="none" stroke="currentColor" strokeWidth="2" d="M3 13 13 3m0 8.65V3H4.35" />
    </svg>
  );
}

export function MoreButton({ href, children }: { href: string; children: string }) {
  return (
    <SmartLink href={href} className={s.more}>
      <Roll text={children} />
      <span className={s.moreIcon} aria-hidden>
        <Arrow />
      </span>
    </SmartLink>
  );
}

export function RoundButton({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className={s.round} aria-label={label}>
      {children}
    </SmartLink>
  );
}

/** Infeniti's logo in two colourways; the navbar's CSS shows the one that suits the background. */
export function InfenitiLogo() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.logoOnLight} src="/sites/infeniti/logo-dark.png" alt="" width={236} height={70} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.logoOnDark} src="/sites/infeniti/logo.png" alt="" width={236} height={70} />
    </>
  );
}
