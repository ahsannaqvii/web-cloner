import type { Metadata } from "next";
import { Bottom } from "@/components/sites/cuberto/Bottom";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Features } from "@/components/sites/cuberto/Features";
import { Middle } from "@/components/sites/cuberto/Middle";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { Top } from "@/components/sites/cuberto/Top";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

export const metadata: Metadata = {
  title: "Infeniti - Building Software Around Your Business",
  description: "Custom software for businesses that have outgrown off-the-shelf solutions.",
};

export default function Home() {
  return (
    // Infeniti's brand colours, on the homepage only for now (see .theme-infeniti in globals.css).
    <div className="theme-infeniti">
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <Top />
        <Features />
        <Middle />
        <Bottom />
      </main>
    </div>
  );
}
