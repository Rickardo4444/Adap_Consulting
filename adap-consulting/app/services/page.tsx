import Services from "@/components/Services";
import Hero from "@/components/Hero";

export default function ServicesPage() {
  return (
    <>
      <Hero
        badge="Nuestros Servicios"
        title="Servicios de Consultoria Integral"
        subtitle="Ofrecemos soluciones especializadas en cosultoria estrategica y energia
        sostenible, diseñadas para maximizar el valor de su organizacion."
        showButtons={false}
      />

      <Services
        showExtra={true}
      />
    </>
  );
}