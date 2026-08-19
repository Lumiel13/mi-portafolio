"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "3+", label: "Proyectos entregados" },
  { number: "1+", label: "Años de experiencia" },
  { number: "2", label: "Clientes freelance" },
];

const timeline = [
  {
    year: "En curso",
    title: "Lic. Multimedia y Animación Digital",
    desc: "UANL — Formación en diseño, video y desarrollo digital.",
  },
  {
    year: "Freelance",
    title: "Desarrollo Web",
    desc: "Geko Tree Services, FADIEM — sitios completos de principio a fin.",
  },
  {
    year: "Multimedia",
    title: "Diseño & Producción",
    desc: "After Effects, DaVinci Resolve, Photoshop — contenido visual y edición.",
  },
];

export default function About() {
  return (
    <section
      id="me"
      className="grid w-full grid-cols-1 bg-cream lg:grid-cols-[1fr_1.3fr]"
    >
      {/* Imagen lateral */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative hidden h-full min-h-[500px] w-full overflow-hidden lg:block"
      >
        <img
          src="/img/About.png"
          alt="Uriel Almaguer"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Contenido */}
      <div className="flex flex-col justify-center px-8 py-20 sm:px-14">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-xs italic tracking-widest text-clay"
        >
          ( ACERCA MÍ )
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-2 font-serif text-4xl font-bold text-ink sm:text-5xl"
        >
          Uriel Almaguer Arias
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-clay sm:text-lg"
        >
          Estudiante de Multimedia y Animación Digital, Multimedia Designer y 
          freelance en desarrollo web y diseño digital. Me apasiona combinar 
          tecnología, el diseño y la creatividad para crear experiencias digitales 
          funcionales, visualmente atractivas e interactivas. Si tienes una idea, 
          la transformo en una experiencia digital.  
        </motion.p>

        {/* Números rápidos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex gap-10"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl font-bold text-ink">
                {stat.number}
              </p>
              <p className="mt-1 text-xs text-clay">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Mini timeline */}
        <div className="mt-12 flex flex-col gap-6 border-l border-clay pl-6">
          {timeline.map((entry, i) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="relative"
            >
              <span className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-clay" />
              <p className="text-xs tracking-widest text-ink">
                {entry.year.toUpperCase()}
              </p>
              <p className="mt-1 font-medium text-ink">{entry.title}</p>
              <p className="mt-1 text-sm text-clay">{entry.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}