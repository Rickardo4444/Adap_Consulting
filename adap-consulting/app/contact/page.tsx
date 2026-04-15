import Hero from "@/components/Hero";
import ContactSection from "@/components/ContactSection";
import ContactCTA from "@/components/ContactInf";

export default function ContactPage() {

  return (
    <>
      <Hero
        badge="Contactenos"
        title="Soluciones diseñadas para tu empresa"
        subtitle="¿Tiene un proyecto en mente? Nuestro equipo está listo para ayudarle a transformar sus desafíos en oportunidades de crecimiento."
        showButtons={false}
      />
    
    <ContactSection />
    <ContactCTA />
    </>
  );
}