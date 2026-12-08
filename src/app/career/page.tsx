import type { Metadata } from "next";
import { Careers } from "@/components/sites/cuberto/careers/Careers";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

export const metadata: Metadata = {
  title: "Careers - Build Your Best Career with Infeniti",
  description:
    "Join a product-focused software company solving real business problems with modern technology. See our open roles.",
};

export default function CareersPage() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <Careers />
      </main>
    </>
  );
}
