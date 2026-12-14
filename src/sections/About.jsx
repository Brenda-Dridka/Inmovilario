import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Handshake, Award } from "lucide-react";

const values = [
  {
    icon: Building2,
    number: "01",
    title: "Experiencia",
    description: "Conocimiento y compromiso en cada proyecto.",
  },
  {
    icon: Handshake,
    number: "02",
    title: "Confianza",
    description: "Relaciones transparentes y soluciones responsables.",
  },
  {
    icon: Award,
    number: "03",
    title: "Calidad",
    description: "Atención a cada detalle y excelencia en ejecución.",
  },
];

export default function About() {
  return (
    <section
      id="nosotros"
      className="overflow-hidden bg-[#F2EFE7] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-12">
        {/* IMAGEN */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative h-[380px] overflow-hidden md:h-[550px]">
            <img
              src="/images/about.jpg"
              alt="Proyecto arquitectónico Inmobiliaria Madajo"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* DETALLE DECORATIVO */}
          <div className="absolute -bottom-4 -right-4 -z-0 h-28 w-28 border-b-2 border-r-2 border-[#B5121B]" />

          <div className="absolute bottom-0 left-0 bg-[#B5121B] px-6 py-5 text-white">
            <span className="block font-['Playfair_Display'] text-3xl">IM</span>
            <span className="text-[9px] uppercase tracking-[0.2em]">
              Inmobiliaria Madajo
            </span>
          </div>
        </motion.div>

        {/* CONTENIDO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#B5121B]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#77736D]">
              Quiénes somos
            </span>
          </div>

          <h2 className="max-w-xl font-['Playfair_Display'] text-4xl leading-tight text-[#242424] md:text-5xl lg:text-[58px]">
            Experiencia que transforma ideas
            <span className="italic text-[#A49D91]"> en espacios.</span>
          </h2>

          <p className="mt-7 max-w-lg text-sm leading-7 text-[#77736D]">
            En Inmobiliaria Madajo desarrollamos soluciones integrales en
            arquitectura, construcción y proyectos inmobiliarios. Trabajamos con
            compromiso, calidad y atención en cada etapa para transformar ideas
            en proyectos reales.
          </p>

          <a
            href="#servicios"
            className="group mt-7 inline-flex items-center gap-3 border-b border-[#B5121B] pb-2 text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Conoce nuestros servicios
            <ArrowUpRight
              size={16}
              className="text-[#B5121B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          {/* VALORES */}
          <div className="mt-12 border-t border-[#D5D0C7]">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="flex items-center gap-5 border-b border-[#D5D0C7] py-5"
                >
                  <span className="text-xs text-[#B5121B]">{item.number}</span>

                  <Icon
                    size={25}
                    strokeWidth={1.2}
                    className="text-[#B5121B]"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-['Playfair_Display'] text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#77736D]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
