"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/app/data/skills";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 12, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="bg-white/20 px-8 py-24 sm:px-14">
      <motion.span
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-xs tracking-widest text-clay"
      >
        ( HABILIDADES )
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-2 font-serif text-4xl font-bold text-vino sm:text-5xl"
      >
        Herramientas y tecnologías
      </motion.h2>

      {/* Grid 2x2 de categorías */}
      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 * catIndex }}
            className="rounded-xl border border-sabia bg-gris p-6 sm:p-8"
          >
            <h3 className="font-serif text-xl font-bold text-ink">
              {category.title}
            </h3>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-5 flex flex-wrap gap-3"
            >
              {category.skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    className="group flex items-center gap-2 rounded-full border border-sabia bg-white px-3.5 py-2 transition hover:bg-white"
                  >
                    <Icon className="h-4 w-4 text-vino transition group-hover:text-gold" />
                    <span className="text-xs text-clay">{skill.name}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}