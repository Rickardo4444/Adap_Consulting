import { Mail, Phone, MapPin } from "lucide-react";
import ScrollLink from "../ui/ScrolltoFormButtom";

import { FooterData } from "@/types/footer";

type FooterProps = {
  footer: FooterData;
};

export default function Footer({ footer }: FooterProps) {
  if (!footer) return null;

  return (
    <footer className="bg-[#0a192f] text-white">

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 text-center border-b border-slate-800">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          {footer.ctaTitle}
        </h2>
        <p className="text-slate-400 mb-10 max-w-xl mx-auto text-sm md:text-base">
          {footer.ctaSubtitle}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <ScrollLink
            href="/contact#formulario"
            targetId="formulario"
            path="/contact"
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold px-8 py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
            {footer.ctaButtonText}
            <span>→</span>
          </ScrollLink>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-12">
        {/* Empresa */}
        <div className="space-y-4">
          <h4 className="font-bold mb-5 text-slate-200">
            {footer.companyTitle}
          </h4>
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 text-slate-900 font-bold w-8 h-8 flex items-center justify-center rounded">
              {footer.companyName?.charAt(0)}
            </div>
            <span className="font-bold text-xl">
              {footer.companyName}
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            {footer.companyDescription}
          </p>
        </div>

        {/* Servicios */}
        <div>
          <h4 className="font-bold mb-5 text-slate-200">
            {footer.servicesTitle}
          </h4>
          <ul className="space-y-3 text-sm text-slate-400">
            {footer.services?.map((service) => (
            <li key={service.id}>
              {service.href ? (
                <ScrollLink
                  href={service.href}
                  targetId={service.targetId}
                  path={service.path || "/"}
                  className="hover:text-emerald-400 transition-colors"
                  activeClassName="text-emerald-400"
                >
                  {service.label}
                </ScrollLink>
              ) : (
                <span className="text-slate-400">
                  {service.label}
                </span>
              )}

            </li>
            ))}
          </ul>
        </div>

        {/* Navegación */}
        <div>
          <h4 className="font-bold mb-5 text-slate-200">
            {footer.companyLinksTitle}
          </h4>
          <ul className="space-y-3 text-sm text-slate-400">
            {footer.companyLinks?.map((link) => (
              <li key={link.id}>
                <ScrollLink
                  href={link.href}
                  targetId={link.targetId}
                  path={link.path}
                  className="hover:text-emerald-400 transition-colors"
                  activeClassName="text-emerald-400">
                  {link.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div className="space-y-4">
          <h4 className="font-bold mb-5 text-slate-200">
            {footer.contactTitle}
          </h4>
          <div className="flex items-start gap-3 text-sm text-slate-400">
            <Mail className="w-4 h-4 text-emerald-500 mt-1" />
            <span className="break-all">
              {footer.email}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Phone className="w-4 h-4 text-emerald-500" />
            <span>
              {footer.phone}
            </span>
          </div>
          <div className="flex items-start gap-3 text-sm text-slate-400">
            <MapPin className="w-4 h-4 text-emerald-500 mt-1" />
            <span>
              {footer.location}
            </span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-t border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left text-xs text-slate-500">
          <p>
            {footer.copyright}
          </p>
          <div className="flex gap-6 flex-wrap justify-center">
            {footer.legalLinks?.map((item) => (
              <span
                key={item.id}
                className="hover:text-white cursor-pointer transition-colors">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}