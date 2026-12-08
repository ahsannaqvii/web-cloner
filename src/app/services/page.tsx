import type { Metadata } from "next";
import { Cursor } from "@/components/Cursor";
import { Navbar } from "@/components/Navbar";
import { servicesOverview } from "@/components/services/overview";
import { ServicePage } from "@/components/services/ServicePage";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: servicesOverview.metaTitle,
  description: servicesOverview.metaDescription,
};

/** infeniti.io/service's content in the Cuberto service-page layout. */
export default function Services() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar inverse />
      <main>
        <ServicePage service={servicesOverview} />
      </main>
    </>
  );
}
