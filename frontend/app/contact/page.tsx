import type { Metadata } from "next";

import Hero from "@/components/sections/Hero";
import ContactClient from "./ContactClient";

import { getContactHero } from "@/lib/heroes";
import { getContactPage } from "@/lib/contact-page";

/* SEO */
export const metadata: Metadata = {
  title: "Contacto | ADAP Consulting",

  description:
    "Contáctese con ADAP Consulting para recibir asesoría en consultoría estratégica, transformación digital y soluciones energéticas.",

  keywords: [
    "contacto ADAP Consulting",
    "consultoría estratégica",
    "consultoría empresarial",
    "transformación digital",
    "energía sostenible",
    "consultoría Perú",
    "consultoría Arequipa",
  ],

  openGraph: {
    title: "Contacto | ADAP Consulting",

    description:
      "Póngase en contacto con ADAP Consulting y descubra cómo podemos ayudar a su empresa.",

    url: "https://adapconsulting.com/contact",

    siteName: "ADAP Consulting",

    locale: "es_PE",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Contacto | ADAP Consulting",

    description:
      "Comuníquese con ADAP Consulting para soluciones estratégicas y energéticas.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function ContactPage() {
  const hero = await getContactHero();
  const contact = await getContactPage();

  if (!hero || !contact) return null;

  return (
    <>
      <Hero
        badge={hero.badge}
        title={hero.title}
        subtitle={hero.subtitle}
        showButtons={hero.showButtons}
        buttons={hero.buttons}
      />

      <ContactClient contact={contact} />
    </>
  );
}