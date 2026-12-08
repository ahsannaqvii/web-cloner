import type { Metadata } from "next";
import { Careers } from "@/components/careers/Careers";
import { Cursor } from "@/components/Cursor";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";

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
