"use client";

import { useRef, useState, type Dispatch, type RefObject, type SetStateAction } from "react";
import { cn } from "@/lib/utils";
import { CALENDLY } from "./content";
import { Container } from "./ui";
import s from "./services/Service.module.css";

/* Pieces shared by the contact page form and the service pages' quick contact form. */

/** Contact forms: up to 10 files, 25 MB in total (the source's limits). Pass other limits for e.g. a résumé. */
export function useAttachments({ maxMb = 25, maxFiles = 10 }: { maxMb?: number; maxFiles?: number } = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const size = files.reduce((n, f) => n + f.size, 0);
  const error =
    size > maxMb * 1024 * 1024
      ? `Size limit has been exceeded (${maxMb} mb)`
      : files.length > maxFiles
        ? maxFiles === 1
          ? "Attach one file"
          : `Attach up to ${maxFiles} files`
        : "";
  return { files, setFiles, error };
}

export function Attachments({
  files,
  setFiles,
  error,
  large = false,
  single = false,
  label = "Add attachment",
  accept,
}: {
  files: File[];
  setFiles: Dispatch<SetStateAction<File[]>>;
  error: string;
  large?: boolean;
  /** One file only: a new pick replaces the old one. */
  single?: boolean;
  label?: string;
  accept?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={cn(s.file, large && s.fileLg)}>
      <input
        ref={input}
        type="file"
        name="attachments"
        multiple={!single}
        accept={accept}
        aria-label={label}
        className={s.fileInput}
        onChange={(e) => {
          const picked = Array.from(e.currentTarget.files ?? []);
          setFiles((prev) => (single ? picked.slice(0, 1) : [...prev, ...picked]));
          e.currentTarget.value = "";
        }}
      />
      <button type="button" className={s.add} onClick={() => input.current?.click()}>
        <svg viewBox="0 0 18 20" aria-hidden>
          <path
            fill="currentColor"
            d="m15.43 11-1 1-4.81 4.84a4.57 4.57 0 0 1-6.46-6.46l7.75-7.75a2.74 2.74 0 1 1 3.87 3.88l-7.1 7.1a.92.92 0 0 1-1.29 0 .94.94 0 0 1 0-1.3l3.88-3.87.32-.32 1-1a.92.92 0 0 0-1.3-1.29l-1 1-.29.32L5.1 11A2.74 2.74 0 0 0 9 14.9l7.1-7.1a4.57 4.57 0 0 0-6.48-6.46L8.33 2.63 1.87 9.09a6.39 6.39 0 0 0 9 9l4.85-4.85 1-1a.92.92 0 0 0 0-1.3.91.91 0 0 0-1.29.06z"
          />
        </svg>
        <span>{label}</span>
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
      {error && <span className={s.fileMessage}>{error}</span>}
    </div>
  );
}

export function openDialog(dialog: RefObject<HTMLDialogElement | null>) {
  dialog.current?.show();
  document.documentElement.classList.add("modal");
}

/** The site has no form backend yet: say so plainly and offer the discovery call instead. */
export function NotSentDialog({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const close = () => {
    ref.current?.close();
    document.documentElement.classList.remove("modal");
  };
  return (
    <dialog ref={ref} className={s.modal} onClick={close}>
      <div className={s.modalBackdrop} />
      <div className={s.modalContent}>
        <Container>
          <div className={s.modalHeader}>Not sent</div>
          <div className={s.modalText}>
            <p>
              This form isn&apos;t connected yet, so nothing was sent. Please{" "}
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                book a discovery call
              </a>{" "}
              instead.
            </p>
          </div>
        </Container>
      </div>
    </dialog>
  );
}
