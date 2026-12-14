import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageLayout from "../components/PageLayout";

const services = [
  {
    slug: "arquitectura",
    title: "Arquitectura y planos",
    category: "Diseño y planeación",
    description:
      "Desarrollo de propuestas arquitectónicas, distribución de espacios y documentación para planear proyectos.",
    image: "/images/servicios/arquitectura.jpg",
  },
  {
    slug: "construccion",
    title: "Construcción",
    category: "Desarrollo de obra",
    description:
      "Soluciones para materializar proyectos de construcción, considerando las necesidades de cada cliente.",
    image: "/images/servicios/construccion.jpg",
  },
  {
    slug: "remodelacion",
    title: "Remodelación",
    category: "Transformación de espacios",
    description:
      "Renovación y actualización de espacios para adaptarlos a nuevos usos y necesidades.",
    image: "/images/servicios/remodelacion.jpg",
  },
  {
    slug: "demolicion",
    title: "Demolición",
    category: "Preparación de terrenos",
    description:
      "Trabajos de demolición y preparación de espacios para nuevos proyectos.",
    image: "/images/servicios/demolicion.jpg",
  },
];

export default function ServicesPage() {
  return (
    <PageLayout>
      <section className="px-6 pb-24 pt-36 md:px-16">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B5121B]">
            Nuestros servicios
          </span>

          <h1 className="mt-5 max-w-3xl text-5xl leading-tight md:text-7xl">
            Soluciones para cada etapa de tu proyecto.
          </h1>

          <p className="mt-7 max-w-2xl leading-8 text-[#77746E]">
            Conoce las áreas en las que podemos acompañarte y descubre cómo
            podemos ayudarte a desarrollar tus ideas.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                to={`/servicios/${service.slug}`}
                className="group"
              >
                <div className="relative h-[320px] overflow-hidden bg-[#D5D3CE]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-6 left-6 text-xs uppercase tracking-widest text-white/70">
                    {service.category}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-[#D5D3CE] py-6">
                  <div>
                    <span className="text-xs text-[#B5121B]">
                      SERVICIO 0{index + 1}
                    </span>
                    <h2 className="mt-2 text-2xl">{service.title}</h2>
                    <p className="mt-2 text-sm text-[#77746E]">
                      {service.description}
                    </p>
                  </div>
                  <ArrowUpRight className="shrink-0 text-[#B5121B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
