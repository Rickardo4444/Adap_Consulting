import Hero from "@/components/Hero";
import ContactSection from "@/components/ContactSection";
import ContactCTA from "@/components/ContactInf";

export default function ContactPage() {

  return (
    <>
      <Hero
        badge="Contactenos"
        title="¿Tiene un proyecto en mente?"
        subtitle="Nuestro equipo esta listo para ayudarle a tranformar sus desafios en oportunidades de crecimiento."
        showButtons={false}
      />
    
    <ContactSection />
    <ContactCTA />
    </>
  );
}