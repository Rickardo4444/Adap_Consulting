import Link from "next/link";
import ScrollLink from "./ScrolltoFormButtom";
export default function Navbar() {
  return (
    <header className="w-full bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 ">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-900 text-white font-bold rounded-lg w-10 h-10 flex items-center justify-center">
            A
          </div>
          <div>
            <p className="font-semibold text-gray-800">ADAP</p>
            <p className="text-xs text-gray-500">Consulting</p>
          </div>
        </div>

        {/* RIGHT SIDE menu+boton*/}
        <div className="flex items-center gap-8">
          
          {/* Menu */}
          <nav className="hidden md:flex items-center gap-8 text-gray-600">
            <ScrollLink href="/" path="/" className="transition">
              Inicio
            </ScrollLink>

            <ScrollLink href="/services" path="/services" className="transition">
              Servicios
            </ScrollLink>

            <ScrollLink href="/about" path="/about" className="transition">
              Nosotros
            </ScrollLink>

            <ScrollLink href="/contact" path="/contact" className="transition">
              Contacto
            </ScrollLink>
          </nav>

          {/* Button */}
          <Link href="/contact"
            className="bg-blue-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-800 inline-block">
            Solicitar consulta
          </Link>

        </div>

      </div>
    </header>
  );
}