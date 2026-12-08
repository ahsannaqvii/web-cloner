"use client";

import { useRef, useState, type FormEvent } from "react";
import { Attachments, NotSentDialog, openDialog, useAttachments } from "../forms";
import { InView } from "../InView";
import { SplitReveal } from "../SplitReveal";
import { Container, CtaButton } from "../ui";
import type { QuickContactSection } from "./content";
import s from "./Service.module.css";

function Field({
  name,
  type = "text",
  placeholder,
  required,
  textarea,
}: {
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  textarea?: boolean;
}) {
  return (
    <label className={s.field}>
      {textarea ? (
        <textarea rows={1} name={name} placeholder={placeholder} aria-label={placeholder} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} aria-label={placeholder} required={required} />
      )}
      {required && <span className={s.required} aria-hidden />}
      <span className={s.line} aria-hidden />
    </label>
  );
}

/**
 * QuickContactSection: name / email / phone / project / attachments form on a dark card. It
 * validates like the source (Submit enables once required fields are valid). This clone has no
 * backend, so submitting opens the source's message overlay explaining that.
 */
export function QuickContact({ section }: { section: QuickContactSection }) {
  const form = useRef<HTMLFormElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [valid, setValid] = useState(false);
  const attachments = useAttachments();

  const check = () => setValid(Boolean(form.current?.checkValidity()));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (attachments.error || !form.current?.checkValidity()) return;
    openDialog(modal);
  };

  return (
    <section className={s.quick}>
      <div className={s.quickFill} aria-hidden />
      <div className={s.quickContent}>
        <Container size="lg">
          <div className={s.quickHeader}>
            <SplitReveal as="h2">{section.header}</SplitReveal>
          </div>
          <InView className={s.quickMain} shownClassName={s.quickMainShown}>
            <div className={s.quickBg} aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={section.bg} alt="" loading="lazy" />
            </div>
            <form ref={form} className={s.form} noValidate onInput={check} onSubmit={onSubmit}>
              <div className={s.formGrid}>
                <Field name="name" placeholder="Your name" required />
                <Field name="email" type="email" placeholder="Your email" required />
                <Field name="phone" type="tel" placeholder="Your phone" />
              </div>
              <div className={s.formGrid}>
                <Field name="mess" placeholder="Tell us about your project" textarea />
              </div>
              <div className={s.formGrid}>
                <Attachments {...attachments} />
                <div className={s.submit}>
                  <CtaButton submit disabled={!valid || Boolean(attachments.error)} fill inverse size="md">
                    Submit
                  </CtaButton>
                </div>
              </div>
            </form>
          </InView>
        </Container>
      </div>

      <NotSentDialog ref={modal} />
    </section>
  );
}
