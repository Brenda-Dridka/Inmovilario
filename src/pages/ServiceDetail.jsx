import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageLayout from "../components/PageLayout";

const services = {
  arquitectura: {
    title: "Arquitectura y planos",
    category: "Diseño y planeación",
    image: "/images/servicios/arquitectura.jpg",
    description:
      "El diseño arquitectónico permite organizar, planear y visualizar un proyecto antes de su ejecución.",
    details: [
      "Desarrollo de propuestas arquitectónicas.",
      "Distribución y aprovechamiento de espacios.",
      "Elaboración de planos y documentación de proyecto.",
      "Planeación de soluciones de diseño.",
    ],
  },
  construccion: {
    title: "Construcción",
    category: "Desarrollo de obra",
    image: "/images/servicios/construccion.jpg",
    description:
      "Convertimos las ideas en espacios construidos mediante una planeación adecuada y atención a las necesidades de cada proyecto.",
    details: [
      "Planeación de trabajos de construcción.",
      "Desarrollo y ejecución de obra.",
      "Coordinación de actividades del proyecto.",
      "Seguimiento de necesidades y avances.",
    ],
  },
  remodelacion: {
    title: "Remodelación",
    category: "Transformación de espacios",
    image: "/images/servicios/remodelacion.jpg",
    description:
      "Renovamos espacios para mejorar su funcionalidad, apariencia y aprovechamiento.",
    details: [
      "Renovación de espacios interiores y exteriores.",
      "Actualización de acabados.",
      "Redistribución de espacios.",
      "Mejoras y adecuaciones.",
    ],
  },
  demolicion: {
    title: "Demolición",
    category: "Preparación de espacios",
    image: "/images/servicios/demolicion.jpg",
    description:
      "Trabajos orientados a preparar espacios para nuevas etapas de construcción y desarrollo.",
    details: [
      "Planeación de trabajos de demolición.",
      "Preparación de espacios.",
      "Coordinación de trabajos de retiro.",
      "Organización de actividades de obra.",
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services[slug];

  if (!service) {
    return (
      <PageLayout>
        <div className="px-6 py-40 text-center">
          <h1 className="text-4xl">Servicio no encontrado</h1>
          <Link to="/servicios" className="mt-6 inline-block text-[#B5121B]">
            Regresar a servicios
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <section className="px-6 pb-24 pt-36 md:px-16">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/servicios"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[#77746E] hover:text-[#B5121B]"
          >
            <ArrowLeft size={17} />
            Todos los servicios
          </Link>

          <span className="block text-xs uppercase tracking-[0.3em] text-[#B5121B]">
            {service.category}
          </span>

          <h1 className="mt-5 max-w-4xl text-5xl md:text-7xl">
            {service.title}
          </h1>

          <div className="mt-12 grid gap-12 md:grid-cols-2 md:items-center">
            <img
              src={service.image}
              alt={service.title}
              className="h-[420px] w-full object-cover"
            />

            <div>
              <h2 className="mb-5 text-3xl">
                Desarrollamos tus ideas contigo.
              </h2>

              <p className="leading-8 text-[#77746E]">{service.description}</p>

              <h3 className="mb-5 mt-10 text-xl">¿Qué podemos ofrecerte?</h3>

              <ul className="space-y-4">
                {service.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex gap-3 text-sm text-[#77746E]"
                  >
                    <span className="text-[#B5121B]">—</span>
                    {detail}
                  </li>
                ))}
              </ul>

              <Link
                to="/contacto"
                className="mt-10 inline-flex items-center gap-4 bg-[#B5121B] px-7 py-4 text-sm text-white hover:bg-[#920E16]"
              >
                Solicitar cotización
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
