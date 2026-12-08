import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";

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
