import { Target, Zap, TrendingUp, Lightbulb, ShieldCheck, Globe,Leaf, Medal,Settings } from "lucide-react";

type ServicesProps = {
  showExtra?: boolean;
};

const services = [
  {
    title: "Consultoría Estratégica",
    description: "Definimos estrategias de negocio alineadas con sus objetivos corporativos.",
    features: ["Planificación estratégica", "Due diligence empresarial", "Optimización de procesos"],
    icon: <Target className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Energía Sostenible",
    description: "Soluciones energéticas eficientes que reducen costes y huella ambiental.",
    features: ["Auditorías energéticas", "Gestión de eficiencia", "Energías renovables"],
    icon: <Zap className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Transformación Digital",
    description: "Implementamos tecnologías que aceleran la innovación y competitividad.",
    features: ["Digitalización de procesos", "Análisis de datos avanzado", "Automatización inteligente"],
    icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Innovación Empresarial",
    description: "Fomentamos la cultura de innovación para mantener ventajas competitivas.",
    features: ["Design thinking", "Desarrollo de productos", "Gestión del cambio"],
    icon: <Lightbulb className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Compliance y Riesgos",
    description: "Garantizamos el cumplimiento normativo y la gestión efectiva de riesgos.",
    features: ["Gestión de riesgos", "Auditoría de compliance", "Gobierno corporativo"],
    icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Expansión Internacional",
    description: "Acompañamos su crecimiento en nuevos mercados globales.",
    features: ["Análisis de mercados", "Estrategia de entrada", "Operaciones internacionales"],
    icon: <Globe className="w-6 h-6 text-emerald-500" />,
  },
];

const extraServices = [
  {
    title: "Eficiencia Energetica",
    description: "Identificamos oportunidades de ahorro y optimizacion energetica.",
    features: ["Auditorias energeticas", "Optimizacion de comsumos", "Monitorizacion en tiempo real"],
    icon: <Zap className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Energias Renovables",
    description: "Diseñamos e implementamos proyectos de generacion limpia.",
    features: ["Estudios de viabilidada", "Fotovoltaica y eolica", "Almacenamiento energetico"],
    icon: <Leaf className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Gestion Energetica",
    description: "Establecemos sistemas de gestion segun ISO 50001",
    features: ["Implementacion de ISO 50001", "Politicas energeticas", "Formacion de equipos"],
    icon: <Settings className="w-6 h-6 text-emerald-500" />,
  },
];
const extraServices2 = [
  {
    title: "Innovacion y R&D",
    description: "Fomentamos la innovacion sistematica en su organizacion.",
    features: ["Innovacion abierta", "Gestion de innovacion", "Nuevos modelos de negocio"],
    icon: <Lightbulb className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Intenacionalizacion",
    description: "Expandimos su negocio a nuevos mercados globales.",
    features: ["Market entry strategy", "Due diligence internacional", "Estructuras globales"],
    icon: <Globe className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Excelencia Operativa",
    description: "Implementamos sistemas de gestion de clase mundial",
    features: ["Certificaciones ISO", "Total Quality Management", "Mejora continua"],
    icon: <Medal className="w-6 h-6 text-emerald-500" />,
  },
];

export default function Services({ showExtra = false }: ServicesProps) {
  return (
    <section id="servicios" className="bg-gray-100 py-16 scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 🔹 ENCABEZADO 1 */}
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

        {/* 🔹 GRID 1 */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${showExtra ? "mb-20" : "mb-0"}`}>
          {services.map((service, index) => (
            <Card key={index} service={service} />
          ))}
        </div>

        {/* SOLO SI showExtra */}
        {showExtra && (
          <>
            {/* 🔹 ENCABEZADO 2 */}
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

            {/* 🔹 GRID 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {extraServices.map((service, index) => (
                <Card key={index} service={service} />
              ))}
            </div>
            {/* 🔹 ENCABEZADO 3 */}
            <div className="text-center mb-16">
              <span className="text-emerald-500 font-semibold text-sm uppercase bg-emerald-50 px-3 py-1 rounded-full">
                Servicios Especializados
              </span>
              <h2 className="mt-4 text-4xl font-bold text-slate-900">
                Soluciones adaptadas a su sector
              </h2>
              <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
                Aplicamos conocimiento sectorial profundo para entregar valor diferencial
              </p>
            </div>

            {/* 🔹 GRID 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {extraServices2.map((service, index) => (
                <Card key={index} service={service} />
              ))}
            </div>
          </>
        )}

      </div>
    </section>
  );
}

function Card({ service }: any) {
  return (
    <div className="p-8 border border-slate-200 bg-white rounded-xl 
                    hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] 
                    transition duration-300 cursor-pointer">

      {/* ICONO PRO */}
      <div className="w-12 h-12 flex items-center justify-center 
                      rounded-lg bg-emerald-50 mb-6">
        {service.icon}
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
        {service.features.map((f: string, i: number) => (
          <li key={i} className="text-sm text-slate-600 flex items-center">
            <span className="text-emerald-500 mr-2">→</span>
            {f}
          </li>
        ))}
      </ul>

    </div>
  );
}