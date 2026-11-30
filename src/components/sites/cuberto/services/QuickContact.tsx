"use client";

import { useRef, useState, type FormEvent } from "react";
import { InView } from "../InView";
import { SplitReveal } from "../SplitReveal";
import { Container, CtaButton } from "../ui";
import type { QuickContactSection } from "./content";
import s from "./Service.module.css";

const MAX_BYTES = 25 * 1024 * 1024; // source: 25 MB in total
const MAX_FILES = 10;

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
 * backend, so submitting opens the source's message overlay explaining that and offering email.
 */
export function QuickContact({ section }: { section: QuickContactSection }) {
  const form = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [valid, setValid] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const size = files.reduce((n, f) => n + f.size, 0);
  const fileError =
    size > MAX_BYTES ? "Size limit has been exceeded (25 mb)" : files.length > MAX_FILES ? "Attach up to 10 files" : "";

  const check = () => setValid(Boolean(form.current?.checkValidity()));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fileError || !form.current?.checkValidity()) return;
    modal.current?.show();
    document.documentElement.classList.add("modal");
  };

  const closeModal = () => {
    modal.current?.close();
    document.documentElement.classList.remove("modal");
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
                <div className={s.file}>
                  <input
                    ref={fileInput}
                    type="file"
                    name="attachments"
                    multiple
                    aria-label="Attachment"
                    className={s.fileInput}
                    onChange={(e) => {
                      const picked = Array.from(e.currentTarget.files ?? []);
                      setFiles((prev) => [...prev, ...picked]);
                      e.currentTarget.value = "";
                    }}
                  />
                  <button type="button" className={s.add} onClick={() => fileInput.current?.click()}>
                    <svg viewBox="0 0 18 20" aria-hidden>
                      <path
                        fill="currentColor"
                        d="m15.43 11-1 1-4.81 4.84a4.57 4.57 0 0 1-6.46-6.46l7.75-7.75a2.74 2.74 0 1 1 3.87 3.88l-7.1 7.1a.92.92 0 0 1-1.29 0 .94.94 0 0 1 0-1.3l3.88-3.87.32-.32 1-1a.92.92 0 0 0-1.3-1.29l-1 1-.29.32L5.1 11A2.74 2.74 0 0 0 9 14.9l7.1-7.1a4.57 4.57 0 0 0-6.48-6.46L8.33 2.63 1.87 9.09a6.39 6.39 0 0 0 9 9l4.85-4.85 1-1a.92.92 0 0 0 0-1.3.91.91 0 0 0-1.29.06z"
                      />
                    </svg>
                    <span>Add attachment</span>
                  </button>
                  {files.length > 0 && (
                    <span className={s.fileItems}>
                      {files.map((f, i) => (
                        <button
                          key={`${f.name}-${i}`}
                          type="button"
                          className={s.fileItem}
                          aria-label={`Remove ${f.name}`}
                          onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                        >
                          <i aria-hidden />
                          <b>{f.name}</b>
                        </button>
                      ))}
                    </span>
                  )}
                  {fileError && <span className={s.fileMessage}>{fileError}</span>}
                </div>
                <div className={s.submit}>
                  <CtaButton submit disabled={!valid || Boolean(fileError)} fill inverse size="md">
                    Submit
                  </CtaButton>
                </div>
              </div>
            </form>
          </InView>
        </Container>
      </div>

      <dialog ref={modal} className={s.modal} onClick={closeModal}>
        <div className={s.modalBackdrop} />
        <div className={s.modalContent}>
          <Container>
            <div className={s.modalHeader}>Not sent</div>
            <div className={s.modalText}>
              <p>
                This copy of the form isn&apos;t connected to a backend yet, so nothing was submitted. Please{" "}
                <a href="mailto:info@cuberto.com" onClick={(e) => e.stopPropagation()}>
                  send us an email
                </a>{" "}
                instead.
              </p>
            </div>
          </Container>
        </div>
      </dialog>
    </section>
  );
}
