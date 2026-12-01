"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Attachments, NotSentDialog, openDialog, useAttachments } from "../forms";
import { afterUncover } from "../PageTransition";
import { SplitReveal } from "../SplitReveal";
import { Container, CtaButton, Roll } from "../ui";
import f from "../services/Service.module.css";
import s from "./Contact.module.css";

/** infeniti.io's five services, offered as chips instead of its free-text "Service" field. */
const interests = [
  "Web & Application Development",
  "Custom SaaS Development",
  "AI Solutions & Automations",
  "MVP Development",
  "Custom AI Solutions",
];

const fields = [
  { name: "first-name", label: "First name", autoComplete: "given-name", error: "Please enter your first name" },
  { name: "last-name", label: "Last name", autoComplete: "family-name", error: "Please enter your last name" },
  {
    name: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    error: "Please enter a valid email address",
  },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", error: "Please enter your phone number" },
  { name: "country", label: "Country", autoComplete: "country-name", error: "Please enter your country" },
  { name: "message", label: "Message", textarea: true, error: "Please tell us what it's about" },
];

/**
 * cuberto.com/contacts layout with infeniti.io/contact's fields (all required, as there). There is no
 * backend yet, so submitting only explains that nothing was sent.
 */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [valid, setValid] = useState(false);
  const attachments = useAttachments();
  const [entered, setEntered] = useState(false);

  useEffect(
    () =>
      afterUncover(() => {
        const raf = requestAnimationFrame(() => setEntered(true));
        return () => cancelAnimationFrame(raf);
      }),
    [],
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (attachments.error || !form.current?.checkValidity()) return;
    openDialog(modal);
  };

  let row = 0;
  const reveal = () => ({ "--i": row++ }) as CSSProperties;

  return (
    <section className={s.section}>
      <Container>
        <div className={s.header}>
          <SplitReveal as="h1" stagger={0.1} shown={entered}>
            What Can We Build Together?
          </SplitReveal>
        </div>
        <SplitReveal className={s.intro} shown={entered}>
          <p>Share your vision, and let&apos;s start mapping out your next success story.</p>
        </SplitReveal>

        <form
          ref={form}
          className={cn(s.form, entered && s.formShown)}
          noValidate
          onInput={() => setValid(Boolean(form.current?.checkValidity()))}
          onSubmit={onSubmit}
        >
          <fieldset className={s.group} style={reveal()}>
            <legend className={s.label}>I&apos;m interested in...</legend>
            <div className={s.chips}>
              {interests.map((name) => (
                <label key={name} className={s.chip}>
                  <input type="checkbox" name="service" value={name} />
                  <span className={s.box}>
                    <span className={s.ripple} aria-hidden>
                      <span />
                    </span>
                    <span className={s.chipTitle}>
                      <Roll text={name} />
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {fields.map((field) => (
            <div key={field.name} className={s.group} style={reveal()}>
              <label className={cn(f.field, s.field)}>
                {field.textarea ? (
                  <textarea rows={1} name={field.name} placeholder={field.label} aria-label={field.label} required />
                ) : (
                  <input
                    type={field.type ?? "text"}
                    name={field.name}
                    placeholder={field.label}
                    aria-label={field.label}
                    autoComplete={field.autoComplete}
                    required
                  />
                )}
                <span className={cn(f.required, s.required)} aria-hidden />
                <span className={f.line} aria-hidden />
              </label>
              <span className={s.message}>{field.error}</span>
            </div>
          ))}

          <div className={s.group} style={reveal()}>
            <Attachments {...attachments} large />
          </div>

          <div className={s.submit} style={reveal()}>
            <CtaButton submit disabled={!valid || Boolean(attachments.error)}>
              Send request
            </CtaButton>
          </div>
        </form>
      </Container>
      <NotSentDialog ref={modal} />
    </section>
  );
}
