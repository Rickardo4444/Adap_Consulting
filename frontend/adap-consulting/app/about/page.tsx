import About from "@/components/About";
import Hero from "@/components/Hero";
export default function AboutPage() {
  return (
      <>
        <Hero
          badge="Nosotros"
          title="Nuestra Identidad"
          subtitle="Somos una firma de consultoria estrategica especializada en maximizar el desempeño operativo y la
          eficiencia energetica."
          showButtons={false}
        />
  
        <About
        showFull={true}
        />
      </>
    );
}