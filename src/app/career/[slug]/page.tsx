import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobPage } from "@/components/sites/cuberto/careers/JobPage";
import { getJob, jobs } from "@/components/sites/cuberto/careers/content";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

type Props = { params: Promise<{ slug: string }> };

/** Only the listed roles exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = getJob((await params).slug);
  return job ? { title: `${job.title} - Infeniti`, description: job.summary } : {};
}

export default async function JobRoute({ params }: Props) {
  const job = getJob((await params).slug);
  if (!job) notFound();
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <JobPage job={job} />
      </main>
    </>
  );
}
