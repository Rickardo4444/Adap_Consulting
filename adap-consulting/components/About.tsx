import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    {
      title: "Expertise multidisciplinar",
      desc: "Equipo de consultores con experiencia en Big Four y sectores estratégicos.",
    },
    {
      title: "Enfoque data-driven",
      desc: "Decisiones basadas en análisis riguroso y métricas de negocio objetivas.",
    },
    {
      title: "Compromiso con resultados",
      desc: "Medimos nuestro éxito por el impacto tangible en sus KPIs de negocio.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Texto Izquierda - Se mantiene igual */}
        <div>
          <span className="text-emerald-500 font-semibold text-sm bg-emerald-50 px-3 py-1 rounded-full">
            Por qué ADAP
          </span>
          <h2 className="text-4xl font-bold text-slate-900 mt-6 mb-4 leading-tight max-w-lg">
            Excelencia y rigor en cada proyecto
          </h2>
          <p className="text-slate-500 text-lg mb-10 max-w-lg">
            Nuestra metodología combina las mejores prácticas internacionales con un profundo conocimiento del mercado local.
          </p>

          <div className="space-y-8 max-w-lg">
            {points.map((point, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">{point.title}</h4>
                  <p className="text-slate-500 text-sm mt-1">{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bloque Imagen Derecha - Replicando el diseño de Figma */}
        <div className="relative">
          {/* Imagen Principal (el equipo) */}
          <div className="rounded-2xl overflow-hidden shadow-xl aspect-w-4 aspect-h-3">
            <img 
              src="/images/equipo-trabajando.jpg" // REEMPLAZA CON LA RUTA DE TU IMAGEN PRINCIPAL EN /public
              alt="Equipo de ADAP Consulting colaborando" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Tarjeta FLOTANTE - Reemplazada por una IMAGEN */}
          {/* El tamaño (w-32) y la posición (-bottom-6 -left-6) replican el efecto de Figma */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-xl border-4 border-white shadow-2xl overflow-hidden bg-white">
            <img 
              src="/images/sello-experiencia.png" // REEMPLAZA CON LA RUTA DE TU SELLO O LOGO FLOTANTE EN /public
              alt="Certificado o sello de experiencia" 
              className="w-full h-full object-contain p-2" // Usa object-contain para logos/sellos con pading
            />
          </div>
        </div>
      </div>
    </section>
  );
}