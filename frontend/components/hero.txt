import ScrollLink from "./ScrolltoFormButtom";

type HeroProps = {
  title: string;
  subtitle: string;
  badge: string;
  showButtons?: boolean;
};
export default function Hero({ title, subtitle, badge, showButtons }: HeroProps) {
  return (
    <section className="bg-[#0c253e] text-white py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">

        <span className="bg-teal-700 text-xs md:text-sm px-4 py-1 rounded-full">
          {badge}
        </span>

        {/* Texto responsivo: 3xl en móvil, 5xl en PC */}
        <h1 className="text-3xl md:text-5xl font-bold mt-6 leading-tight">
          {title}
        </h1>

        <p className="mt-6 text-gray-300 max-w-2xl text-sm md:text-base">
          {subtitle}
        </p>

        {showButtons && (
          /* Botones: en columna para móvil, en fila para PC */
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            
            <ScrollLink href="/contact#formulario" targetId="formulario" path="/contact" 
              className="bg-teal-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-400 text-center">
              Solicitar consulta →
            </ScrollLink>

            <ScrollLink href="/services#servicios" targetId="servicios" path="/services" 
              className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-white hover:text-black text-center">
              Explorar Servicios
            </ScrollLink>
          </div>
        )}

      </div>
    </section>
  );
}