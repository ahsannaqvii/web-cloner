import type { Metadata } from "next";
import { Bottom } from "@/components/sites/cuberto/Bottom";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Features } from "@/components/sites/cuberto/Features";
import { Middle } from "@/components/sites/cuberto/Middle";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { Top } from "@/components/sites/cuberto/Top";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

export const metadata: Metadata = {
  title: "Infeniti - Custom Software & AI Development Company",
  description:
    "We design and build web apps, SaaS products and AI automations for businesses ready to outgrow off-the-shelf tools.",
};

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <Top />
        <Features />
        <Middle />
        <Bottom />
      </main>
    </>
  );
}
