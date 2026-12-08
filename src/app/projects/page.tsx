import type { Metadata } from "next";
import { Cursor } from "@/components/Cursor";
import { Footer, Outro } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/projects/Projects";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Work - Building Software Around Your Business",
  description:
    "Selected Infeniti projects: Padel Bazaar, Artic Audit, FindHer, Zehenify and Routify.",
};

export default function CubertoProjects() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <Projects />
        <Outro />
        <Footer />
      </main>
    </>
  );
}
