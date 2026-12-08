import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cursor } from "@/components/Cursor";
import { Navbar } from "@/components/Navbar";
import { ServicePage } from "@/components/services/ServicePage";
import { getService, services } from "@/components/services/content";
import { SmoothScroll } from "@/components/SmoothScroll";

type Props = { params: Promise<{ slug: string }> };

/** Only the four cloned service pages exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.metaTitle, description: s.metaDescription } : {};
}

export default async function CubertoService({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar inverse />
      <main>
        <ServicePage service={service} />
      </main>
    </>
  );
}
