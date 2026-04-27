import {Target,Zap,TrendingUp,Lightbulb,ShieldCheck,Globe,Leaf,Medal,Settings,} from "lucide-react";

import { getServices } from "@/lib/services";

/*  MAPEO DE ICONOS */
const iconMap: any = {
  "Consultoría Estratégica": <Target className="w-6 h-6 text-emerald-500" />,
  "Energía Sostenible": <Zap className="w-6 h-6 text-emerald-500" />,
  "Transformación Digital": <TrendingUp className="w-6 h-6 text-emerald-500" />,
  "Innovación Empresarial": <Lightbulb className="w-6 h-6 text-emerald-500" />,
  "Compliance y Riesgos": <ShieldCheck className="w-6 h-6 text-emerald-500" />,
  "Expansión Internacional": <Globe className="w-6 h-6 text-emerald-500" />,

  "Eficiencia Energetica": <Zap className="w-6 h-6 text-emerald-500" />,
  "Energias Renovables": <Leaf className="w-6 h-6 text-emerald-500" />,
  "Gestion Energetica": <Settings className="w-6 h-6 text-emerald-500" />,

  "Innovacion y R&D": <Lightbulb className="w-6 h-6 text-emerald-500" />,
  "Intenacionalizacion": <Globe className="w-6 h-6 text-emerald-500" />,
  "Excelencia Operativa": <Medal className="w-6 h-6 text-emerald-500" />,
};

/* 🔹 TIPADO */
type Service = {
  id: number;
  title: string;
  description: string;
  features: string[];
  category: "main" | "extra1" | "extra2";
};

type Props = {
  showExtra?: boolean;
};

export default async function Services({ showExtra = false }: Props) {
  const services: Service[] = await getServices();

  const mainServices = services.filter((s) => s.category === "main");
  const extra1Services = services.filter((s) => s.category === "extra1");
  const extra2Services = services.filter((s) => s.category === "extra2");

  return (
    <section id="servicios" className="bg-gray-100 py-16 scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="text-emerald-500 font-semibold text-sm uppercase bg-emerald-50 px-3 py-1 rounded-full">
            Nuestros Servicios
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Soluciones integrales para su empresa
          </h2>

          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Combinamos consultoría estratégica y soluciones innovadoras.
          </p>
        </div>

        {/* SERVICIOS PRINCIPALES */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${showExtra ? "mb-16" : "mb-0"}`}>
          {mainServices.map((s) => (
            <Card key={s.id} service={s} />
          ))}
        </div>

        {/* 🔹 EXTRAS SOLO SI showExtra */}
        {showExtra && (
          <>
            {/*  ENERGIA */}
            <div className="text-center mb-16">
              <span className="text-emerald-500 font-semibold text-sm uppercase bg-emerald-50 px-3 py-1 rounded-full">
                Energía
              </span>

              <h2 className="mt-4 text-4xl font-bold text-slate-900">
                Soluciones de Energía Sostenible
              </h2>

              <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
                Impulsamos la transición energética con soluciones eficientes y sostenibles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {extra1Services.map((s) => (
                <Card key={s.id} service={s} />
              ))}
            </div>

            {/* 🔹 ESPECIALIZADOS */}
            <div className="text-center mb-16">
              <span className="text-emerald-500 font-semibold text-sm uppercase bg-emerald-50 px-3 py-1 rounded-full">
                Servicios Especializados
              </span>

              <h2 className="mt-4 text-4xl font-bold text-slate-900">
                Soluciones adaptadas a su sector
              </h2>

              <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
                Aplicamos conocimiento sectorial profundo para entregar valor diferencial.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {extra2Services.map((s) => (
                <Card key={s.id} service={s} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* 🔹 CARD */
function Card({ service }: { service: Service }) {
  return (
    <div className="p-8 border border-slate-200 bg-white rounded-xl 
                 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] 
                 transition duration-300 cursor-pointer">
      {/* ICONO */}
      <div className="w-12 h-12 flex items-center justify-center 
                      rounded-lg bg-emerald-50 mb-6">
        {iconMap[service.title] || null}
      </div>

      {/* TITULO */}
      <h3 className="text-xl font-bold text-black mb-4">
        {service.title}
      </h3>

      {/* DESCRIPCIÓN */}
      <p className="mb-6 text-slate-500 leading-relaxed">
        {service.description}
      </p>

      {/* FEATURES */}
      <ul className="space-y-2">
        {service.features?.map((f, i) => (
          <li key={i} className="text-sm text-slate-600 flex items-center">
            <span className="text-emerald-500 mr-2">→</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}