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

      <div className="mt-6 flex justify-center gap-4 flex-wrap">
        
        <button className="flex items-center gap-2 bg-white text-gray-800 px-5 py-3 rounded-lg shadow border border-gray-300 hover:bg-blue-900 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-blue-900">
          <Phone className="w-5 h-5" />
          +51 900 900 900
        </button>

        <button className="flex items-center gap-2 bg-white text-gray-800 px-5 py-3 rounded-lg shadow border border-gray-300 hover:bg-blue-900 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-blue-900">
          <Mail className="w-5 h-5" />
          info@adapconsulting.com
        </button>

      </div>
    </section>
  );
}