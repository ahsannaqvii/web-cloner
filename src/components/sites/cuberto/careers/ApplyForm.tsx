"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Attachments, NotSentDialog, openDialog, useAttachments } from "../forms";
import { InView } from "../InView";
import { Container, CtaButton } from "../ui";
import { Header } from "../about/parts";
import a from "../about/About.module.css";
import c from "../contact/Contact.module.css";
import f from "../services/Service.module.css";
import s from "./Careers.module.css";

/** infeniti.io's application fields, all required there too. */
const fields = [
  { name: "first-name", label: "First name", autoComplete: "given-name", error: "Please enter your first name" },
  { name: "last-name", label: "Last name", autoComplete: "family-name", error: "Please enter your last name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", error: "Please enter a valid email address" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", error: "Please enter your phone number" },
  { name: "location", label: "Location (city)", autoComplete: "address-level2", error: "Please enter your city" },
];

/**
 * Application form in the contact page's style. There is no backend yet, so submitting only explains
 * that nothing was sent (same as the contact forms).
 */
export function ApplyForm({ role }: { role: string }) {
  const form = useRef<HTMLFormElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [valid, setValid] = useState(false);
  const resume = useAttachments({ maxMb: 10, maxFiles: 1 });
  const hasResume = resume.files.length > 0;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasResume || resume.error || !form.current?.checkValidity()) return;
    openDialog(modal);
  };

  let row = 0;
  const reveal = () => ({ "--i": row++ }) as CSSProperties;

  return (
    <section className={s.apply} id="apply">
      <Container size="lg">
        <Header className={a.header}>Apply for this job</Header>
        <p className={s.applyNote}>
          {role}. All fields are required; attach your résumé or cover letter (max 10 MB).
        </p>
        <form
          ref={form}
          noValidate
          onInput={() => setValid(Boolean(form.current?.checkValidity()))}
          onSubmit={onSubmit}
        >
          <input type="hidden" name="role" value={role} />
          <InView className={cn(c.form, s.applyForm)} shownClassName={c.formShown}>
            {fields.map((field) => (
              <div key={field.name} className={c.group} style={reveal()}>
                <label className={cn(f.field, c.field)}>
                  <input
                    type={field.type ?? "text"}
                    name={field.name}
                    placeholder={field.label}
                    aria-label={field.label}
                    autoComplete={field.autoComplete}
                    required
                  />
                  <span className={cn(f.required, c.required)} aria-hidden />
                  <span className={f.line} aria-hidden />
                </label>
                <span className={c.message}>{field.error}</span>
              </div>
            ))}
            <div className={cn(c.group, s.applyFile)} style={reveal()}>
              <Attachments
                {...resume}
                large
                single
                label="Upload résumé or cover letter"
                accept=".pdf,.doc,.docx,.txt,.rtf"
              />
            </div>
            <div className={cn(c.submit, s.applySubmit)} style={reveal()}>
              <CtaButton submit disabled={!valid || !hasResume || Boolean(resume.error)}>
                Send application
              </CtaButton>
            </div>
          </InView>
        </form>
      </Container>
      <NotSentDialog ref={modal} />
    </section>
  );
}
