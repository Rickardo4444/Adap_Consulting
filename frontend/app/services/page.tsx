import type { Metadata } from "next";

import Services from "@/components/sections/Services";
import Hero from "@/components/sections/Hero";

import { getServicesHero } from "@/lib/heroes";

/* SEO */
export const metadata: Metadata = {
  title: "Servicios | ADAP Consulting",

  description:
    "Descubra los servicios de ADAP Consulting en consultoría estratégica, transformación digital, optimización operativa y energía sostenible.",

  keywords: [
    "servicios ADAP Consulting",
    "consultoría estratégica",
    "transformación digital",
    "optimización operativa",
    "energía sostenible",
    "consultoría empresarial",
    "consultoría Perú",
  ],

  openGraph: {
    title: "Servicios | ADAP Consulting",

    description:
      "Explore nuestros servicios de consultoría estratégica y soluciones energéticas para empresas.",

    url: "https://adapconsulting.com/services",

    siteName: "ADAP Consulting",

    locale: "es_PE",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Servicios | ADAP Consulting",

    description:
      "Conozca los servicios de ADAP Consulting para empresas modernas.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function ServicesPage() {
  const hero = await getServicesHero();

  if (!hero) return null;

  return (
    <>
      <Hero
        badge={hero.badge}
        title={hero.title}
        subtitle={hero.subtitle}
        showButtons={hero.showButtons}
        buttons={hero.buttons}
      />

      <Services showExtra={true} />
    </>
  );
}