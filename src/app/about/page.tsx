import type { Metadata } from "next";
import { About } from "@/components/about/About";
import { Cursor } from "@/components/Cursor";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "About - Business Meets Engineering",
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
