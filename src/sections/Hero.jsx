import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[750px] items-center overflow-hidden bg-[#242424] md:min-h-[850px]"
    >
      {/* IMAGEN DE FONDO */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero.jpg')",
        }}
      />

      {/* CAPA OSCURA */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

      {/* DETALLE ROJO */}
      <div className="absolute bottom-0 right-0 h-36 w-2 bg-[#B5121B] md:h-52" />

      {/* CONTENIDO */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-36 md:px-12 md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-3xl"
        >
          {/* ETIQUETA */}
          <div className="mb-7 flex items-center gap-4">
            <span className="h-[1px] w-12 bg-[#C21B26]" />
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-white/90">
              Inmobiliaria Madajo
            </span>
          </div>

          {/* TÍTULO */}
          <h1 className="font-['Playfair_Display'] text-5xl leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[88px]">
            Construimos
            <br />
            espacios.
            <br />
            <span className="font-normal italic text-[#E9DCCB]">
              Creamos oportunidades.
            </span>
          </h1>

          {/* DESCRIPCIÓN */}
          <p className="mt-8 max-w-lg text-sm leading-7 text-white/80 md:text-base">
            Diseño, construcción y proyectos inmobiliarios con la calidad y
            confianza que mereces.
          </p>

          {/* BOTONES */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#proyectos"
              className="group flex items-center gap-4 bg-[#B5121B] px-7 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#8E0D15]"
            >
              Conoce nuestros proyectos
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#nosotros"
              className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:text-[#E9DCCB]"
            >
              Conócenos
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* INDICADOR INFERIOR */}
        <div className="mt-20 hidden items-center gap-4 md:flex">
          <span className="h-[1px] w-16 bg-white/50" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/70">
            Arquitectura · Construcción · Gestión
          </span>
        </div>
      </div>
    </section>
  );
}
