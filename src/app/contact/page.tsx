import type { Metadata } from "next";
import { ContactForm } from "@/components/sites/cuberto/contact/ContactForm";
import { Cursor } from "@/components/sites/cuberto/Cursor";
import { Footer } from "@/components/sites/cuberto/Footer";
import { Navbar } from "@/components/sites/cuberto/Navbar";
import { SmoothScroll } from "@/components/sites/cuberto/SmoothScroll";

export const metadata: Metadata = {
  title: "Contact - Building Software Around Your Business",
  description: "Share your vision, and let's start mapping out your next success story.",
};

export default function Contact() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <ContactForm />
        <Footer />
      </main>
    </>
  );
}
