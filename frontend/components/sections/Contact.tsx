"use client";

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { postContact } from "@/lib/contact";


export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Por favor completa los campos obligatorios");
      return;
    }

    setLoading(true);

    const res = await postContact(form);

    setLoading(false);

    if (res) {
      alert("Mensaje enviado correctamente");
      setForm({
        name: "",
        email: "",
        service: "",
        message: "",
      });
    } else {
      alert("Error al enviar");
    }
  };

  return (
    <main className="bg-white">
      {/* SECCIÓN PRINCIPAL: FORMULARIO E INFO */}
      <section id="formulario" className="py-16 scroll-mt-14">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          
          {/* COLUMNA IZQUIERDA: FORMULARIO */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-3xl font-bold text-slate-900">
              Solicite una consulta
            </h2>

            <p className="text-slate-500 mt-4 text-base">
              Complete el formulario y nos pondremos en contacto en menos de 24 horas.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Nombre completo"
                  className="p-3 rounded-lg bg-white text-slate-900 border border-gray-300 w-full focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                />

                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email corporativo"
                  className="p-3 rounded-lg bg-white text-slate-900 border border-gray-300 w-full focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                />
              </div>

              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="p-3 rounded-lg bg-white text-slate-900 border border-gray-300 w-full focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
              >
                <option value="" className="text-gray-400">
                  Seleccione un servicio
                </option>
                <option>Consultoría Six Sigma</option>
                <option>Energía Sostenible</option>
                <option>Transformación Digital</option>
              </select>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="¿En qué podemos ayudarle?"
                className="p-3 rounded-lg bg-white text-slate-900 border border-gray-300 w-full h-32 focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full text-slate-900 font-bold px-6 py-3 rounded-lg shadow border border-gray-300 hover:bg-blue-900 hover:text-white transition focus:outline-none"
              >
                {loading ? "Enviando..." : "Enviar solicitud de consulta"}
              </button>
            </form>
          </div>

          {/* COLUMNA DERECHA: INFO DE CONTACTO */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-slate-900">
              Información de contacto
            </h2>

            <p className="text-slate-500 mt-4 mb-8 text-lg">
              Estamos en Yanahuara para atender a las empresas líderes de la región.
            </p>

            <div className="space-y-6">
              <ContactItem icon={<Mail className="w-5 h-5" />} title="Email" desc="info@adapconsulting.com" />
              <ContactItem icon={<Phone className="w-5 h-5" />} title="Teléfono" desc="+51 900 900 900" />
              <ContactItem icon={<MapPin className="w-5 h-5" />} title="Oficina" desc="Yanahuara, Arequipa, Perú" />
              <ContactItem icon={<Clock className="w-5 h-5" />} title="Horario" desc="Lunes a Viernes 9:00 - 18:00" />
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN INFERIOR: LLAMADA DIRECTA */}
      <section className="bg-gray-100 py-16 text-center border-t border-gray-200">
        <h2 className="text-2xl font-bold text-slate-900">
          ¿Prefiere una llamada directa?
        </h2>
        
        <p className="text-slate-500 mt-2">
          Nuestro equipo comercial está disponible de lunes a viernes de 9:00 a 18:00
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap px-6">
          <a 
            href="tel:+51900900900" 
            className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-lg shadow border border-gray-300 hover:bg-blue-900 hover:text-white transition focus:outline-none group"
          >
            <Phone className="w-5 h-5 text-blue-900 group-hover:text-white transition-colors" />
            +51 900 900 900
          </a>

          <a 
            href="mailto:info@adapconsulting.com" 
            className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-lg shadow border border-gray-300 hover:bg-blue-900 hover:text-white transition focus:outline-none group"
          >
            <Mail className="w-5 h-5 text-blue-900 group-hover:text-white transition-colors" />
            info@adapconsulting.com
          </a>
        </div>
      </section>
    </main>
  );
}

/* COMPONENTE INTERNO ORIGINAL (SIN CAMBIOS DE ESTILO) */
function ContactItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="p-3 bg-white border border-gray-300 rounded-lg text-blue-900 group-hover:bg-blue-900 group-hover:text-white transition-all shadow-sm">
        {icon}
      </div>
      <div>
        <p className="font-bold text-slate-900 text-sm uppercase tracking-wide">{title}</p>
        <p className="text-slate-500">{desc}</p>
      </div>
    </div>
  );
}