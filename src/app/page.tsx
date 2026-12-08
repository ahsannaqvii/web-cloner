import type { Metadata } from "next";
import { Bottom } from "@/components/Bottom";
import { Cursor } from "@/components/Cursor";
import { Features } from "@/components/Features";
import { Middle } from "@/components/Middle";
import { Navbar } from "@/components/Navbar";
import { Top } from "@/components/Top";
import { SmoothScroll } from "@/components/SmoothScroll";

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
