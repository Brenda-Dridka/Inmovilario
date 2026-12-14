import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    servicio: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const texto = `
Hola, quiero solicitar una cotización.

Nombre: ${form.nombre}
Correo: ${form.correo}
Teléfono: ${form.telefono}
Servicio: ${form.servicio}

Mensaje:
${form.mensaje}
    `;

    // Sustituye este número por el WhatsApp oficial de Madajo.
    const numero = "5210000000000";

    window.open(
      `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`,
      "_blank",
    );
  };

  return (
    <section
      id="contacto"
      className="bg-[#242424] px-6 py-24 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="mb-5 block text-xs font-semibold uppercase tracking-[0.3em] text-[#B5121B]">
            Contacto
          </span>

          <h2 className="max-w-3xl text-4xl leading-tight md:text-6xl">
            Hagamos realidad
            <br />
            <span className="italic text-[#D5D3CE]">tu próximo proyecto.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/60">
            Cuéntanos qué tienes en mente. Estamos listos para ayudarte a
            transformar tus ideas en espacios reales.
          </p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Información */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-9">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 items-center justify-center bg-white/5 text-[#B5121B]">
                  <Mail size={21} />
                </div>
                <div>
                  <p className="mb-1 text-xs uppercase tracking-widest text-white/40">
                    Correo electrónico
                  </p>
                  <p className="text-base">Agrega el correo oficial</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 items-center justify-center bg-white/5 text-[#B5121B]">
                  <Phone size={21} />
                </div>
                <div>
                  <p className="mb-1 text-xs uppercase tracking-widest text-white/40">
                    Teléfono
                  </p>
                  <p className="text-base">Agrega el teléfono oficial</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 items-center justify-center bg-white/5 text-[#B5121B]">
                  <MapPin size={21} />
                </div>
                <div>
                  <p className="mb-1 text-xs uppercase tracking-widest text-white/40">
                    Ubicación
                  </p>
                  <p className="text-base">Agrega la dirección de Madajo</p>
                </div>
              </div>
            </div>

            <div className="mt-16 border-l-2 border-[#B5121B] py-2 pl-6">
              <p className="font-serif text-2xl italic text-white/80">
                "Cada gran proyecto comienza con una idea."
              </p>
            </div>
          </motion.div>

          {/* Formulario */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-7"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-3 block text-xs text-white/60">
                  Nombre completo *
                </label>
                <input
                  required
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#B5121B]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs text-white/60">
                  Correo electrónico *
                </label>
                <input
                  required
                  type="email"
                  name="correo"
                  value={form.correo}
                  onChange={handleChange}
                  placeholder="correo@ejemplo.com"
                  className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#B5121B]"
                />
              </div>
            </div>

            <div>
              <label className="mb-3 block text-xs text-white/60">
                Teléfono *
              </label>
              <input
                required
                type="tel"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                placeholder="Tu número de contacto"
                className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#B5121B]"
              />
            </div>

            <div>
              <label className="mb-3 block text-xs text-white/60">
                ¿Qué servicio necesitas? *
              </label>
              <select
                required
                name="servicio"
                value={form.servicio}
                onChange={handleChange}
                className="w-full border-b border-white/20 bg-[#242424] py-3 text-sm text-white/80 outline-none focus:border-[#B5121B]"
              >
                <option value="">Selecciona un servicio</option>
                <option value="Arquitectura y planos">
                  Arquitectura y planos
                </option>
                <option value="Construcción">Construcción</option>
                <option value="Remodelación">Remodelación</option>
                <option value="Demolición">Demolición</option>
                <option value="Proyecto inmobiliario">
                  Proyecto inmobiliario
                </option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div>
              <label className="mb-3 block text-xs text-white/60">
                Cuéntanos sobre tu proyecto *
              </label>
              <textarea
                required
                name="mensaje"
                value={form.mensaje}
                onChange={handleChange}
                rows="4"
                placeholder="Describe brevemente lo que necesitas..."
                className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#B5121B]"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-between bg-[#B5121B] px-7 py-5 text-sm font-semibold transition-colors hover:bg-[#920E16]"
            >
              Enviar solicitud por WhatsApp
              <Send
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            <p className="text-xs leading-5 text-white/40">
              Al enviar, se abrirá WhatsApp con los datos de tu solicitud para
              que puedas enviarlos.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
