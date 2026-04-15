import { Target, Zap, TrendingUp, Lightbulb, ShieldCheck, Globe } from "lucide-react"; // Usando lucide-react para los iconos

const services = [
  {
    title: "Consultoría Estratégica",
    description: "Definimos estrategias de negocio alineadas con sus objetivos corporativos.",
    features: ["Planificación estratégica", "Due diligence empresarial", "Optimización de procesos"],
    icon: <Target className="w-6 h-6 text-slate-600" />,
    highlight: false,
  },
  {
    title: "Energía Sostenible",
    description: "Soluciones energéticas eficientes que reducen costes y huella ambiental.",
    features: ["Auditorías energéticas", "Gestión de eficiencia", "Energías renovables"],
    icon: <Zap className="w-6 h-6 text-emerald-500" />,
    //highlight: true, // Esta es la tarjeta con borde verde
  },
  {
    title: "Transformación Digital",
    description: "Implementamos tecnologías que aceleran la innovación y competitividad.",
    features: ["Digitalización de procesos", "Análisis de datos avanzado", "Automatización inteligente"],
    icon: <TrendingUp className="w-6 h-6 text-slate-600" />,
    highlight: false,
  },
  {
    title: "Innovación Empresarial",
    description: "Fomentamos la cultura de innovación para mantener ventajas competitivas.",
    features: ["Design thinking", "Desarrollo de productos", "Gestión del cambio"],
    icon: <Lightbulb className="w-6 h-6 text-slate-600" />,
    highlight: false,
  },
  {
    title: "Compliance y Riesgos",
    description: "Garantizamos el cumplimiento normativo y la gestión efectiva de riesgos.",
    features: ["Gestión de riesgos", "Auditoría de compliance", "Gobierno corporativo"],
    icon: <ShieldCheck className="w-6 h-6 text-slate-600" />,
    highlight: false,
  },
  {
    title: "Expansión Internacional",
    description: "Acompañamos su crecimiento en nuevos mercados globales.",
    features: ["Análisis de mercados", "Estrategia de entrada", "Operaciones internacionales"],
    icon: <Globe className="w-6 h-6 text-slate-600" />,
    highlight: false,
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <span className="text-emerald-500 font-semibold text-sm tracking-wide uppercase bg-emerald-50 px-3 py-1 rounded-full">
            Nuestros Servicios
          </span>
          <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
            Soluciones integrales para su empresa
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Combinamos expertise en consultoría estratégica y soluciones energéticas sostenibles para impulsar el éxito de su organización.
          </p>
        </div>

        {/* Grid de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-xl border transition-all duration-300 hover:shadow-xl ${
                service.highlight 
                ? "border-emerald-400 ring-1 ring-emerald-400 shadow-lg" 
                : "border-slate-100 bg-white"
              }`}
            >
              {/* Icono contenedor */}
              <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center mb-6">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-slate-500 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Lista de features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-slate-600">
                    <span className="text-emerald-500 mr-2">→</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="text-emerald-500 font-medium text-sm flex items-center hover:underline">
                Conocer más <span className="ml-1">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}