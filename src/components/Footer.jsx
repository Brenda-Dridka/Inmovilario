import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1B1B1B] px-6 py-12 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row md:items-center">
          <div>
            <img
              src="/images/logo.png"
              alt="Inmobiliaria Madajo"
              className="mb-5 h-16 w-auto object-contain"
            />

            <p className="max-w-sm text-sm leading-6 text-white/40">
              Construcción, arquitectura y soluciones inmobiliarias para
              transformar espacios y crear oportunidades.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-sm text-white/60">
            <a href="#inicio" className="transition hover:text-white">
              Inicio
            </a>
            <a href="#nosotros" className="transition hover:text-white">
              Nosotros
            </a>
            <a href="#servicios" className="transition hover:text-white">
              Servicios
            </a>
            <a href="#proyectos" className="transition hover:text-white">
              Proyectos
            </a>
            <a
              href="#contacto"
              className="flex items-center gap-2 transition hover:text-white"
            >
              Contacto <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} Inmobiliaria Madajo S.A. de C.V. Todos
            los derechos reservados.
          </p>

          <p>Construimos espacios. Creamos oportunidades.</p>
        </div>
      </div>
    </footer>
  );
}
