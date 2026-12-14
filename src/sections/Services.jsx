import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Arquitectura y planos",
    description:
      "Diseñamos espacios funcionales y desarrollamos proyectos arquitectónicos a tu medida.",
    image: "/images/servicios/arquitectura.jpg",
  },
  {
    number: "02",
    title: "Construcción",
    description:
      "Construimos proyectos residenciales y comerciales con calidad y compromiso.",
    image: "/images/servicios/construccion.jpg",
  },
  {
    number: "03",
    title: "Remodelación",
    description:
      "Transformamos y renovamos espacios para darles una nueva vida.",
    image: "/images/servicios/remodelacion.jpg",
  },
  {
    number: "04",
    title: "Demolición",
    description:
      "Realizamos trabajos de demolición con planeación y seguridad.",
    image: "/images/servicios/demolicion.jpg",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-[#F8F6F1] py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* ENCABEZADO */}
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#B5121B]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#77736D]">
              Servicios integrales
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-['Playfair_Display'] text-4xl leading-tight md:text-6xl">
              Soluciones completas
              <br />
              <span className="italic text-[#9D958A]">para tus proyectos.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-[#77736D]">
              Acompañamos cada proyecto desde su concepción hasta su
              realización, ofreciendo soluciones integrales.
            </p>
          </div>
        </div>

        {/* TARJETAS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group relative h-[420px] overflow-hidden bg-[#242424]"
            >
              {/* IMAGEN */}
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* OSCURECER IMAGEN */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 transition-all duration-500 group-hover:from-black/95" />

              {/* CONTENIDO */}
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <span className="flex h-10 w-10 items-center justify-center bg-[#B5121B] text-sm text-white">
                  {service.number}
                </span>

                <div>
                  <h3 className="font-['Playfair_Display'] text-2xl text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-h-0 overflow-hidden text-xs leading-6 text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {service.description}
                  </p>

                  <a
                    href="#contacto"
                    className="mt-5 inline-flex items-center gap-3 border-b border-white/50 pb-2 text-[10px] font-semibold uppercase tracking-widest text-white transition-colors hover:border-[#B5121B] hover:text-[#E7B7B7]"
                  >
                    Solicitar información
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
