"use client"; // Necesario para usar useState
import { useState } from "react";
import Link from "next/link";
import ScrollLink from "./ScrolltoFormButtom";
import { Menu, X } from "lucide-react"; // O cualquier librería de iconos

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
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

        {/* Botón Hamburguesa (Solo visible en móvil) */}
        <button 
          className="md:hidden text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-gray-600">
          <ScrollLink href="/" path="/" className="hover:text-blue-900">Inicio</ScrollLink>
          <ScrollLink href="/services" path="/services">Servicios</ScrollLink>
          <ScrollLink href="/about" path="/about">Nosotros</ScrollLink>
          <ScrollLink href="/contact" path="/contact">Contacto</ScrollLink>
          <Link href="/contact" className="bg-blue-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-800">
            Solicitar consulta
          </Link>
        </nav>
      </div>

      {/* Menu Móvil (Se despliega al hacer clic) */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4 text-gray-600">
          <ScrollLink href="/" path="/" onClick={() => setIsOpen(false)}>Inicio</ScrollLink>
          <ScrollLink href="/services" path="/services" onClick={() => setIsOpen(false)}>Servicios</ScrollLink>
          <ScrollLink href="/about" path="/about" onClick={() => setIsOpen(false)}>Nosotros</ScrollLink>
          <ScrollLink href="/contact" path="/contact" onClick={() => setIsOpen(false)}>Contacto</ScrollLink>
          <Link href="/contact" className="bg-blue-900 text-white px-5 py-3 rounded-lg text-center font-medium">
            Solicitar consulta
          </Link>
        </nav>
      )}
    </header>
  );
}