import { Phone, Mail } from "lucide-react";

export default function ContactInf() {
  return (
    <section className="bg-gray-200 py-16 text-center">
      <h2 className="text-2xl font-bold text-gray-800">
        ¿Prefiere una llamada directa?
      </h2>
      <p className="text-gray-500 mt-2">
        Nuestro equipo comercial está disponible de lunes a viernes de 9:00 a 18:00
      </p>

      <div className="mt-6 flex justify-center gap-4">
        <button className="flex items-center gap-2 bg-white px-4 py-2 rounded shadow">
          <Phone /> +51 900 900 900
        </button>

        <button className="flex items-center gap-2 bg-white px-4 py-2 rounded shadow">
          <Mail /> info@adapconsulting.com
        </button>
      </div>
    </section>
  );
}