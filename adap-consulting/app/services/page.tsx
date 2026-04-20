import Services from "@/components/Services";
import Hero from "@/components/Hero";

export default function ServicesPage() {
  return (
    <>
      <Hero
        badge="Nuestros Servicios"
        title="Soluciones diseñadas para tu empresa"
        subtitle="Ofrecemos servicios en consultoría y energía..."
        showButtons={true}
      />

      <Services
        showExtra={true}
      />
    </>
  );
}