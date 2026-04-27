import Hero from "@/components/Hero";
import Contact from "@/components/Contact";

export default function ContactPage() {

  return (
    <>
      <Hero
        badge="Contactenos"
        title="¿Tiene un proyecto en mente?"
        subtitle="Nuestro equipo esta listo para ayudarle a tranformar sus desafios en oportunidades de crecimiento."
        showButtons={false}
      />
    
    <Contact />
    </>
  );
}