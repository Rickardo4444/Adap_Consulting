import {CheckCircle2,Lightbulb,Shield,Target,Users,BadgeCheck,} from "lucide-react";

import Image from "next/image";
import { getAbout } from "@/lib/about";

const iconMap: any = {
  Excelencia: <BadgeCheck className="w-8 h-8 text-emerald-500 mx-auto mb-4" />,
  Innovación: <Lightbulb className="w-8 h-8 text-emerald-500 mx-auto mb-4" />,
  Transparencia: <Shield className="w-8 h-8 text-emerald-500 mx-auto mb-4" />,
  Sostenibilidad: <Target className="w-8 h-8 text-emerald-500 mx-auto mb-4" />,
  Colaboración: <Users className="w-8 h-8 text-emerald-500 mx-auto mb-4" />,
};

const STRAPI_URL = "http://127.0.0.1:1337";

type Props = {
  showFull?: boolean;
};

export default async function About({ showFull = false }: Props) {
  const about = await getAbout();

  if (!about) return null;

  // Extracción directa para Strapi v5asdasd
  const {
    title,
    subtitle,
    image,
    mission,
    vision,
    points,
    team,
    values,
  } = about;

  const heroImageUrl = about.image?.url;

  return (
    <>
      {/* BASE */}
      <section id="pqAdap" className="bg-gray-100 py-16 scroll-mt-14">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          
          <div>
            <span className="text-emerald-500 text-sm font-semibold bg-emerald-50 px-3 py-1 rounded-full uppercase">
              Por qué ADAP
            </span>

            <h2 className="text-4xl font-bold text-slate-900 mt-6 mb-4">
              {title}
            </h2>

            <p className="text-slate-500 mb-10 text-lg">
              {subtitle}
            </p>

            <div className="space-y-6">
              {points?.map((p: any, i: number) => (
                <div key={p.id || i} className="flex gap-4">
                  <CheckCircle2 className="text-emerald-500 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">{p.title}</h4>
                    <p className="text-sm text-slate-500">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IMAGEN PRINCIPAL */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] relative bg-slate-200">
              {heroImageUrl && (
                <Image
                  src={`${STRAPI_URL}${heroImageUrl}`}
                  fill
                  className="object-cover"
                  alt="Equipo ADAP"
                  unoptimized
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {showFull && (
        <>
          {/* 🔹 MISIÓN / VISIÓN */}
          <section className="bg-white py-20">
            <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6">
              <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Target className="text-emerald-500" /> Nuestra Misión
                </h3>
                <p className="text-slate-600 leading-relaxed text-justify whitespace-pre-line">
                  {mission}
                </p>
              </div>

              <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Lightbulb className="text-emerald-500" /> Nuestra Visión
                </h3>
                <p className="text-slate-600 leading-relaxed text-justify whitespace-pre-line">
                  {vision}
                </p>
              </div>
            </div>
          </section>

          {/*EQUIPO */}
          <section className="py-24 bg-gray-50 text-center ">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Nuestro Equipo</h2>
              <p className="text-slate-500 mb-16 max-w-2xl mx-auto">
                Liderazgo con experiencia internacional comprometido con tu éxito.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {team?.map((m: any, i: number) => {
                  const teamImgUrl = m.image?.url;

                  return (
                    <div key={m.id || i} className="bg-white group rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
                      <div className="relative h-64 bg-slate-200 overflow-hidden">
                        {teamImgUrl ? (
                          <Image
                            src={`${STRAPI_URL}${teamImgUrl}`}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                            alt={m.name}
                            unoptimized
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-slate-400">
                            <Users size={48} />
                          </div>
                        )}
                      </div>
                      <div className="p-6 text-left">
                        <h4 className="font-bold text-lg text-slate-900">{m.name}</h4>
                        <p className="text-emerald-500 font-medium text-sm mb-3">{m.role}</p>
                        <p className="text-sm text-slate-500 line-clamp-3">{m.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* VALORES  */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold text-slate-900 mb-16">Nuestros Valores</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                {values?.map((v: any, i: number) => (
                  <div key={v.id || i} className="p-6 transition-all duration-300">
                    {/* Renderiza el icono basado en el título del valor */}
                    {iconMap[v.title] || <BadgeCheck className="w-8 h-8 text-emerald-500 mx-auto mb-4" />}
                    <h4 className="font-bold text-slate-900 mb-2">{v.title}</h4>
                    <p className="text-sm text-slate-500 leading-snug">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
