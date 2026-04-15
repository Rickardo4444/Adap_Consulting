import About from "@/components/About";
import Hero from "@/components/Hero";
export default function AboutPage() {
  return (
      <>
        <Hero
          badge="Nostros"
          title="Soluciones diseñadas para tu empresa"
          subtitle="Ofrecemos servicios en consultoría y energía..."
          showButtons={true}
        />
  
        <About/>
      </>
    );
}