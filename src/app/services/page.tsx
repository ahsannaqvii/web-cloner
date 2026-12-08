import type { Metadata } from "next";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { servicesOverview } from "@/components/sites/cuberto/services/overview";
import { ServicePage } from "@/components/sites/cuberto/services/ServicePage";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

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
