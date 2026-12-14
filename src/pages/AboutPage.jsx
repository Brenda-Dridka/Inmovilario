import { motion } from "framer-motion";
import { Building2, Handshake, Award } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "../components/PageLayout";

const values = [
  {
    icon: Building2,
    title: "Calidad",
    text: "Buscamos que cada proyecto refleje atención al detalle y compromiso en su ejecución.",
  },
  {
    icon: Handshake,
    title: "Confianza",
    text: "Construimos relaciones transparentes y cercanas con nuestros clientes.",
  },
  {
    icon: Award,
    title: "Compromiso",
    text: "Trabajamos con responsabilidad para convertir ideas en resultados.",
  },
];

export default function AboutPage() {
  return (
    <PageLayout>
      <section className="px-6 pb-20 pt-36 md:px-16">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B5121B]">
            Conoce Madajo
          </span>

          <h1 className="mt-5 max-w-4xl text-5xl leading-tight md:text-7xl">
            Construimos más que espacios.
            <span className="italic"> Creamos posibilidades.</span>
          </h1>

          <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">
            <img
              src="/images/about.jpg"
              alt="Arquitectura contemporánea"
              className="h-[420px] w-full object-cover"
            />

            <div>
              <h2 className="mb-5 text-3xl">¿Quiénes somos?</h2>
              <p className="leading-8 text-[#77746E]">
                Inmobiliaria Madajo S.A. de C.V. desarrolla soluciones
                relacionadas con construcción, arquitectura, remodelación,
                demolición y proyectos inmobiliarios.
              </p>
              <p className="mt-5 leading-8 text-[#77746E]">
                Nuestro propósito es acompañar a cada cliente durante el
                desarrollo de sus proyectos, desde la idea inicial hasta la
                transformación de sus espacios.
              </p>
            </div>
          </div>

          <div className="mt-24">
            <h2 className="mb-10 text-4xl">Lo que nos distingue</h2>

            <div className="grid gap-6 md:grid-cols-3">
              {values.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="border-t border-[#D5D3CE] py-8"
                  >
                    <Icon className="mb-6 text-[#B5121B]" size={30} />
                    <h3 className="mb-3 text-2xl">{item.title}</h3>
                    <p className="text-sm leading-7 text-[#77746E]">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <Link
            to="/contacto"
            className="mt-12 inline-flex bg-[#B5121B] px-8 py-4 text-sm text-white hover:bg-[#920E16]"
          >
            Conoce cómo podemos ayudarte
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
