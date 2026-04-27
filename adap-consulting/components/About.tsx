import { CheckCircle2, Lightbulb, Shield, Target, Users, BadgeCheck } from "lucide-react";
import Image from "next/image";

type AboutProps = {
  showFull?: boolean;
};

export default function About({ showFull = false }: AboutProps) {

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

  // 🔥 EQUIPO
  const team = [
    {
      name: "María González",
      role: "Managing Partner",
      desc: "15+ años en Big Four. Especialista en transformación organizacional.",
      img: "/images/team1.jpg",
    },
    {
      name: "Carlos Martínez",
      role: "Partner - Energy",
      desc: "Ingeniero energético con MBA. Experto en sostenibilidad.",
      img: "/images/team2.jpg",
    },
    {
      name: "Ana Rodríguez",
      role: "Partner - Strategy",
      desc: "Consultora estratégica con experiencia en Fortune 500.",
      img: "/images/team3.jpg",
    },
    {
      name: "Javier López",
      role: "Partner - Technology",
      desc: "CTO con experiencia en transformación digital.",
      img: "/images/team4.jpg",
    },
  ];

  // 🔥 VALORES
  const values = [
    { title: "Excelencia", desc: "Altos estándares en cada proyecto.", icon: <BadgeCheck /> },
    { title: "Innovación", desc: "Metodologías modernas.", icon: <Lightbulb /> },
    { title: "Transparencia", desc: "Ética y claridad.", icon: <Shield /> },
    { title: "Sostenibilidad", desc: "Impacto responsable.", icon: <Target /> },
    { title: "Colaboración", desc: "Trabajo conjunto.", icon: <Users /> },
  ];

  return (
    <>
      {/* 🔹 SECCIÓN BASE (SIEMPRE) */}
      <section id="pqAdap" className="bg-gray-100 py-16 scroll-mt-14">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          {/* TEXTO */}
          <div>
            <span className="text-emerald-500 text-sm bg-emerald-50 px-3 py-1 rounded-full">
              Por qué ADAP
            </span>

            <h2 className="text-4xl font-bold text-slate-900 mt-6 mb-4">
              Excelencia y rigor en cada proyecto
            </h2>

            <p className="text-slate-500 mb-10">
              Nuestra metodología combina prácticas internacionales con conocimiento local.
            </p>

            <div className="space-y-6">
              {points.map((p, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="text-emerald-500" />
                  <div>
                    <h4 className="font-bold text-slate-900">{p.title}</h4>
                    <p className="text-sm text-slate-500">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IMAGEN */}
          <div className="relative">
            <div className="rounded-xl overflow-hidden shadow-lg aspect-[4/3] relative">
              <Image src="/images/equipo-trabajando.jpg" fill className="object-cover" alt="" />
            </div>
          </div>

        </div>
      </section>

      {/* 🔥 SOLO SI showFull */}
      {showFull && (
        <>
        {/* 🔹 MISIÓN / VISIÓN */}
          <section className="bg-slate-50 py-16">
            <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6">

              {/* MISIÓN */}
              <div className="p-6 bg-slate-50 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition duration-300">
                <h3 className="text-2xl font-bold text-black mb-4">Nuestra Misión</h3>

                <p className="text-slate-500 text-justify mb-4">
                  En ADAP ayudamos a las organizaciones a mejorar su desempeño y competitividad mediante consultoría 
                  especializada en Six Sigma, gestión de calidad y optimización de procesos.
                </p>

                <p className="text-slate-500 text-justify">
                  Nuestro propósito es transformar la manera en que las empresas trabajan, logrando resultados 
                  medibles que generan eficiencia, confianza y crecimiento sostenible.
                </p>
              </div>

              {/* VISIÓN */}
              <div className="p-6 bg-white rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition duration-300">
                <h3 className="text-2xl font-bold text-black mb-4">Nuestra Visión</h3>

                <p className="text-slate-500 text-justify mb-4">
                  Ser reconocidos como una consultoria lider en latinoamerica en calidad y mejora de procesos, destacando 
                  por la innovacion y el impacto real en nuestros clientes.
                </p>

                <p className="text-slate-500 text-justify">
                  Aspiramos a convertirnos en un referente del sector consultivo, manteniendo la agilidad de una boutique
                  con el rigor y metodologia de las grandes firmas globales.
                </p>
              </div>
            </div>
          </section>
          
          {/* 🔹 EQUIPO */}
          <section className="py-24 bg-white text-center">
            <h2 className="text-4xl font-bold text-black mb-10">Nuestro Equipo</h2>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {team.map((member, i) => (
                <div key={i} className="bg-white shadow rounded-xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300">
                  <div className="relative h-56">
                    <Image src={member.img} fill className="object-cover" alt="" />
                  </div>
                  <div className="p-4 text-left">
                    <h4 className="font-bold text-slate-900">{member.name}</h4>
                    <p className="text-emerald-500 text-sm">{member.role}</p>
                    <p className="text-sm text-slate-500 mt-2">{member.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 🔹 VALORES */}
          <section className="py-10 bg-slate-50 text-center">
            <h2 className="text-4xl font-bold text-black mb-10">Nuestros Valores</h2>

            <div className="grid md:grid-cols-5 gap-6 max-w-6xl mx-auto">
              {values.map((v, i) => (
                <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition duration-300">
                  <div className="mb-3 flex items-center justify-center text-emerald-500">{v.icon}</div>
                  <h4 className="font-bold text-slate-900">{v.title}</h4>
                  <p className="text-sm text-slate-500">{v.desc}</p>
                </div>
              ))}
            </div>
          </section>

          
        </>
      )}
    </>
  );
}