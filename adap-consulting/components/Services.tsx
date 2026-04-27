import {Target,Zap,TrendingUp,Lightbulb,ShieldCheck,Globe,Leaf,Medal,Settings} from "lucide-react";

const iconMap: any = {
  target: <Target className="w-6 h-6 text-emerald-500" />,
  zap: <Zap className="w-6 h-6 text-emerald-500" />,
  trending: <TrendingUp className="w-6 h-6 text-emerald-500" />,
  light: <Lightbulb className="w-6 h-6 text-emerald-500" />,
  shield: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
  globe: <Globe className="w-6 h-6 text-emerald-500" />,
  leaf: <Leaf className="w-6 h-6 text-emerald-500" />,
  medal: <Medal className="w-6 h-6 text-emerald-500" />,
  settings: <Settings className="w-6 h-6 text-emerald-500" />,
};

import { getServices } from "@/lib/services";

export default async function Services({ showExtra = false }: any) {
  const services = await getServices();

  return (
    <section id="servicios" className="bg-gray-100 py-16 scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900">
            Nuestros Servicios
          </h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service: any) => (
            <Card
              key={service.id}
              service={{
                ...service,
                icon: iconMap[service.icon], // 🔥 magia aquí
              }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function Card({ service }: any) {
  return (
    <div className="p-8 border bg-white rounded-xl">

      <div className="mb-6">
        {service.icon}
      </div>

      <h3>{service.title}</h3>
      <p>{service.description}</p>

      <ul>
        {service.features.map((f: string, i: number) => (
          <li key={i}>{f}</li>
        ))}
      </ul>

    </div>
  );
}