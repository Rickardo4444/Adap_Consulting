import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";

import { getHomeHero } from "@/lib/heroes";
import { getStats } from "@/lib/stats";

export default async function Home() {

  const hero = await getHomeHero();
  const stats = await getStats();

  if (!hero || !stats) return null;

  return (
    <>
      <Hero
        badge={hero.badge}
        title={hero.title}
        subtitle={hero.subtitle}
        showButtons={hero.showButtons}
        buttons={hero.buttons}
      />

      <Stats statsData={stats} />

      <Services showExtra={false} />

      <About showFull={false} />
    </>
  );
}