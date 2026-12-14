import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
const links = [
  { name: "Inicio", href: "/" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Servicios", href: "/servicios" },
  { name: "Proyectos", href: "/proyectos" },
  { name: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full border-b border-white/20 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12 bg-white">
        {/* LOGOTIPO */}
        <a href="#inicio" className="flex items-center">
          <img
            src="/images/logo.png"
            alt="Inmobiliaria Madajo"
            className="h-14 w-auto object-contain"
          />
        </a>

        {/* MENÚ DESKTOP */}
        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[#333] transition-colors hover:text-[#B5121B]"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B5121B] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* COTIZACIÓN */}
        <a
          href="#contacto"
          className="hidden items-center gap-3 rounded-sm bg-[#B5121B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#8E0D15] lg:flex"
        >
          Cotizar proyecto
          <ArrowUpRight size={16} />
        </a>

        {/* BOTÓN MÓVIL */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#242424] lg:hidden"
          aria-label="Abrir menú"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* MENÚ MÓVIL */}
      <div
        className={`absolute left-0 top-20 w-full overflow-hidden bg-[#F2EFE7] shadow-xl transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-96 border-t border-black/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-7 py-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-black/10 py-4 text-sm uppercase tracking-widest text-[#242424] hover:text-[#B5121B]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 bg-[#B5121B] py-4 text-sm font-semibold uppercase text-white"
          >
            Cotizar proyecto
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}
