import type { Metadata } from "next";

import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";

import { getAbout } from "@/lib/about";
import { getAboutHero } from "@/lib/heroes";

/* SEO */
export const metadata: Metadata = {
  title: "Nosotros | ADAP Consulting",
  description:
    "Conozca más sobre ADAP Consulting, nuestra experiencia en consultoría estratégica, transformación digital y soluciones energéticas para empresas.",

  keywords: [
    "ADAP Consulting",
    "consultoría estratégica",
    "consultoría empresarial",
    "transformación digital",
    "energía sostenible",
    "consultoría Perú",
    "consultoría Arequipa",
  ],

  openGraph: {
    title: "Nosotros | ADAP Consulting",
    description:
      "Conozca más sobre ADAP Consulting y nuestro enfoque en soluciones estratégicas y energéticas.",
    url: "https://adapconsulting.com/about",
    siteName: "ADAP Consulting",
    locale: "es_PE",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nosotros | ADAP Consulting",
    description:
      "Conozca más sobre ADAP Consulting y nuestra experiencia en consultoría estratégica.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function AboutPage() {
  const about = await getAbout();
  const hero = await getAboutHero();

  if (!about || !hero) return null;

  return (
    <>
      <Hero
        badge={hero.badge}
        title={hero.title}
        subtitle={hero.subtitle}
        showButtons={hero.showButtons}
        buttons={hero.buttons}
      />

      <About showFull={true} />
    </>
  );
}