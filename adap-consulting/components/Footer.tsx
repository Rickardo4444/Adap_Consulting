import { Mail, Phone, MapPin} from "lucide-react";
import ScrollLink from "./ScrolltoFormButtom";
export default function Footer() {

  return (
    <footer className="bg-[#0a192f] text-white">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center border-b border-slate-800">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para transformar su negocio?</h2>
        <p className="text-slate-400 mb-10 max-w-xl mx-auto">
          Contacte con nuestro equipo de expertos y descubra cómo podemos ayudarle a alcanzar sus objetivos estratégicos.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <ScrollLink
            href="/contact#formulario"
            targetId="formulario"
            path="/contact"
            className="btn bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold px-8 py-3 rounded-lg flex items-center gap-2 transition-all">
            Agendar reunión<span>→</span>
          </ScrollLink>
          {/*<button className="border border-slate-600 hover:bg-slate-800 px-8 py-3 rounded-lg font-medium transition-all">
            Ver casos de éxito
          </button>*/}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Info Empresa */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 text-slate-900 font-bold w-8 h-8 flex items-center justify-center rounded">A</div>
            <span className="font-bold text-xl">ADAP</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Soluciones estratégicas de consultoría y energía para empresas de alto rendimiento.
          </p>
        </div>

        {/* Enlaces */}
        <div>
          <h4 className="font-bold mb-6 text-slate-200">Servicios</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li className="hover:text-emerald-400 cursor-pointer">Consultoría Estratégica</li>
            <li className="hover:text-emerald-400 cursor-pointer">Transformación Digital</li>
            <li className="hover:text-emerald-400 cursor-pointer">Energía Sostenible</li>
            <li className="hover:text-emerald-400 cursor-pointer">Optimización Operativa</li>
          </ul>
        </div>
        {/* Empresa */}
        <div>
          <h4 className="font-bold mb-6 text-slate-200">Empresa</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><ScrollLink href="/" targetId="/" path="/" className="hover:text-emerald-400 cursor-pointer" activeClassName="text-emerald-400">
              Inicio
            </ScrollLink></li>
            <li><ScrollLink href="/services#servicios" targetId="servicios" path="/services" className="hover:text-emerald-400 cursor-pointer" activeClassName="text-emerald-400">
              Servicio
            </ScrollLink></li>
            <li><ScrollLink href="/about#pqAdap" targetId="pqAdap" path="/about" className="hover:text-emerald-400 cursor-pointer" activeClassName="text-emerald-400">
              Nosotros
            </ScrollLink></li>
            <li><ScrollLink href="/contact#formulario" targetId="formulario" path="/contact" className="hover:text-emerald-400 cursor-pointer" activeClassName="text-emerald-400">
              Contactos
            </ScrollLink></li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="space-y-4">
          <h4 className="font-bold mb-6 text-slate-200">Contacto</h4>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Mail className="w-4 h-4 text-emerald-500" /> info@adapconsulting.com
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Phone className="w-4 h-4 text-emerald-500" /> +34 900 000 000
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <MapPin className="w-4 h-4 text-emerald-500" /> Arequipa, Peru
          </div>
          {/*<div className="flex gap-4 mt-6">
            <LinkedIn className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
            <X className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
          </div>*/}
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© 2026 ADAP Consulting. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <span className="hover:text-white cursor-pointer">Privacidad</span>
          <span className="hover:text-white cursor-pointer">Términos</span>
          <span className="hover:text-white cursor-pointer">Cookies</span>
        </div>
      </div>
    </footer>
  );
}