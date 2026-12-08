import type { Metadata } from "next";
import localFont from "next/font/local";
import { PageTransition } from "@/components/sites/cuberto/PageTransition";
import s from "@/components/sites/cuberto/page.module.css";
import "./globals.css";

// Cuberto's Suisse Intl files — placeholders until the project's own fonts replace them.
const suisse = localFont({
  variable: "--font-suisse",
  display: "swap",
  src: [
    { path: "../../public/sites/cuberto/fonts/suisseintl-light.woff2", weight: "300", style: "normal" },
    { path: "../../public/sites/cuberto/fonts/suisseintl-regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/sites/cuberto/fonts/suisseintl-medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/sites/cuberto/fonts/suisseintl-semibold.woff2", weight: "600", style: "normal" },
    { path: "../../public/sites/cuberto/fonts/suisseintl-bold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Infeniti - Custom Software & AI Development Company",
  description:
    "We design and build web apps, SaaS products and AI automations for businesses ready to outgrow off-the-shelf tools.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={suisse.variable}>
      <body>
        <div className={s.page}>
          {children}
          {/* Persists across routes so the slide-up transition can cover page changes. */}
          <PageTransition />
        </div>
      </body>
    </html>
  );
}
