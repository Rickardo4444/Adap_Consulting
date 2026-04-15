import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        
        {/* FORMULARIO */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Solicite una consulta
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Complete el formulario y nos pondremos en contacto con usted en menos
            de 24 horas para agendar una reunión inicial sin compromiso.
          </p>

          <form className="mt-6 space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Nombre completo*"
                className="p-3 rounded bg-gray-500 w-full" />
              <input type="email" placeholder="Email corporativo *"
                className="p-3 rounded bg-gray-200 w-full" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Empresa *"
                className="p-3 rounded bg-gray-200 w-full" />
              <input type="text" placeholder="Teléfono"
                className="p-3 rounded bg-gray-200 w-full" />
            </div>

            <select className="p-3 rounded bg-gray-200 w-full">
              <option>Seleccione un servicio</option>
              <option>Consultoría</option>
              <option>Energía</option>
            </select>

            <textarea placeholder="Mensaje *"
              className="p-3 rounded bg-gray-200 w-full h-24"></textarea>

            <button className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800">
              Enviar solicitud
            </button>

            <p className="text-xs text-gray-400">
              * Campos obligatorios. Sus datos serán tratados de forma confidencial.
            </p>
          </form>
        </div>

        {/* INFO CONTACTO */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Información de contacto
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Estamos aquí para responder sus preguntas y ayudarle a encontrar la mejor solución.
          </p>

          <div className="mt-6 space-y-4">
            
            <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
              <Mail className="text-blue-900" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-sm text-gray-500">info@adapconsulting.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
              <Phone className="text-blue-900" />
              <div>
                <p className="font-semibold">Teléfono</p>
                <p className="text-sm text-gray-500">+51 900 900 900</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
              <MapPin className="text-blue-900" />
              <div>
                <p className="font-semibold">Oficina</p>
                <p className="text-sm text-gray-500">
                  Yanahuara, Arequipa, Perú
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
              <Clock className="text-blue-900" />
              <div>
                <p className="font-semibold">Horario</p>
                <p className="text-sm text-gray-500">
                  Lunes a Viernes 9:00 - 18:00
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}