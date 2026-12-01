import type { Metadata } from "next";
import { About } from "@/components/sites/cuberto/about/About";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

export const metadata: Metadata = {
  title: "About - More Than Software. A Partner in the Product",
  description: "Technology partner building custom software around complex workflows",
};

export default function CubertoAbout() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <About />
      </main>
    </>
  );
}
