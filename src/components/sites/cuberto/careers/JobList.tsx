import Link from "next/link";
import { ROUTES } from "../content";
import { DrawDivider } from "../about/parts";
import { Arrow } from "../ui";
import type { Job } from "./content";
import s from "./Careers.module.css";

/** Open roles as full-width rows: title, location and type, a one-line summary and an arrow. */
export function JobList({ jobs }: { jobs: readonly Job[] }) {
  return (
    <ul className={s.jobs}>
      {jobs.map((job) => (
        <li key={job.slug}>
          <DrawDivider className={s.jobDivider} />
          <Link href={`${ROUTES.career}/${job.slug}`} className={s.job}>
            <span className={s.jobTitle}>{job.title}</span>
            <span className={s.jobMeta}>
              <JobTags job={job} />
            </span>
            <span className={s.jobSummary}>{job.summary}</span>
            <span className={s.jobArrow} aria-hidden>
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
      <li aria-hidden>
        <DrawDivider className={s.jobDivider} />
      </li>
    </ul>
  );
}

export function JobTags({ job }: { job: Job }) {
  return (
    <>
      <span className={s.tag}>{job.location}</span>
      <span className={s.tag}>{job.type}</span>
    </>
  );
}
