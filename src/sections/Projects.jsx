import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Residencial",
    category: "Construcción",
    description: "Espacios diseñados para disfrutar cada momento.",
    image: "/images/proyectos/residencial.jpg",
    size: "large",
  },
  {
    number: "02",
    title: "Diseño de interiores",
    category: "Remodelación",
    description: "Transformamos espacios en ambientes únicos.",
    image: "/images/proyectos/interiores.jpg",
    size: "small",
  },
  {
    number: "03",
    title: "Desarrollo arquitectónico",
    category: "Arquitectura",
    description: "Planeación y diseño para nuevos proyectos.",
    image: "/images/proyectos/arquitectura.jpg",
    size: "small",
  },
];

export default function Projects() {
  return (
    <section
      id="proyectos"
      className="bg-[#F2EFE7] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-[#B5121B]">
              Nuestro trabajo
            </span>

            <h2 className="max-w-2xl text-4xl leading-tight text-[#242424] md:text-6xl">
              Proyectos que
              <br />
              <span className="italic">inspiran espacios.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77746E]">
            Cada proyecto representa una oportunidad para crear, transformar y
            construir espacios con propósito.
          </p>
        </motion.div>

        {/* Galería */}
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`group ${
                project.size === "large" ? "md:col-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden bg-[#D5D3CE] ${
                  project.size === "large"
                    ? "h-[420px] md:h-[520px]"
                    : "h-[320px] md:h-[380px]"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <span className="absolute left-6 top-6 text-sm tracking-widest text-white">
                  {project.number}
                </span>

                <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-7 text-white">
                  <div>
                    <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/70">
                      {project.category}
                    </span>

                    <h3 className="text-3xl md:text-4xl">{project.title}</h3>

                    <p className="mt-2 max-w-md text-sm text-white/80">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:border-[#B5121B] group-hover:bg-[#B5121B]">
                    <ArrowUpRight size={21} />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Pie de sección */}
        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-[#D5D3CE] pt-7 md:flex-row md:items-center">
          <p className="text-sm text-[#77746E]">
            Construimos ideas, transformamos espacios y creamos posibilidades.
          </p>

          <a
            href="#contacto"
            className="inline-flex items-center gap-3 text-sm font-semibold text-[#B5121B] transition-all hover:gap-5"
          >
            Hablemos de tu proyecto
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
