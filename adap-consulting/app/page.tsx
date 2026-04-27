import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import About from "@/components/About";

export default function Home() {
  return (
    <>
      <Hero
        badge="Consultoría de Alto Rendimiento"
        title="Transformamos desafíos en oportunidades"
        subtitle="Soluciones estratégicas de consultoría y energía que impulsan el crecimiento sostenible de su organizacion"
        showButtons={true}
      />
      <Stats />
      <Services 
        showExtra={false}
      />
      <About 
        showFull={false}
      />
    </>
  );
}