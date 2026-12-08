import type { Metadata } from "next";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Footer, Outro } from "@/components/sites/cuberto/Footer";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { Projects } from "@/components/sites/cuberto/projects/Projects";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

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
