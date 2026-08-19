"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/app/data/projects";

function ArrowBadge() {
  return (
    <ArrowUpRight className="h-5 w-5 shrink-0 text-gold transition group-hover:translate-x-1 group-hover:-translate-y-1" />
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-cream px-8 py-24 sm:px-14">
      <motion.span
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-xs tracking-widest text-clay"
      >
        ( PROYECTOS )
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-2 font-serif text-4xl font-bold text-vino sm:text-5xl"
      >
        Proyectos desarrollados
      </motion.h2>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px]">
        {projects.map((project, i) => {
          const spanClass =
              project.size === "lg"
              ? "lg:col-span-2 lg:row-span-2"
              : project.size === "wide"
              ? "lg:col-span-2 lg:row-span-1"
              : project.size === "full"
              ? "lg:col-span-4 lg:row-span-1"
              : "lg:col-span-1 lg:row-span-1";
          const baseCard =
            "group block rounded-xl border border-sand bg-white/40 p-4 transition hover:bg-white/70";

          const motionProps = {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.2 },
            transition: { duration: 0.6, delay: 0.08 * i },
          };

          // Layout GRANDE
          if (project.size === "lg") {
            return (
              <motion.div key={project.slug} {...motionProps} className={spanClass}>
                <Link href={`/proyectos/${project.slug}`} className={`${baseCard} flex h-full flex-col`}>
                  <div className="relative flex-1 overflow-hidden rounded-lg">
                    <img
                      src={project.coverImage}
                      alt={project.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-vino">
                        {project.name}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-clay">
                        {project.shortDesc}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-sand px-2.5 py-0.5 text-xs text-clay"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowBadge />
                  </div>
                </Link>
              </motion.div>
            );
          }

          // Layout ANCHO
          if (project.size === "wide") {
            return (
              <motion.div key={project.slug} {...motionProps} className={spanClass}>
                <Link href={`/proyectos/${project.slug}`} className={`${baseCard} flex h-full flex-col sm:flex-row`}>
                  <div className="relative h-40 overflow-hidden rounded-lg sm:h-full sm:w-1/2">
                    <img
                      src={project.coverImage}
                      alt={project.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex flex-1 items-center justify-between gap-3 sm:mt-0 sm:pl-5">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-vino">
                        {project.name}
                      </h3>
                      <p className="mt-2 max-w-xs text-sm leading-relaxed text-clay">
                        {project.shortDesc}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-sand px-2.5 py-0.5 text-xs text-clay"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowBadge />
                  </div>
                </Link>
              </motion.div>
            );
          }
          
          // Layout COMPLETO
          if (project.size === "full") {
            return (
              <motion.div key={project.slug} {...motionProps} className={spanClass}>
                <Link href={`/proyectos/${project.slug}`} className={`${baseCard} flex h-full flex-col sm:flex-row`}>
                  <div className="mt-4 flex flex-1 items-center justify-between gap-3 sm:mt-0 sm:pl-5">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-vino">
                        {project.name}
                      </h3>
                      <p className="mt-2 max-w-xs text-sm leading-relaxed text-clay">
                        {project.shortDesc}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-sand px-2.5 py-0.5 text-xs text-clay"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                                      <div className="relative h-40 overflow-hidden rounded-lg sm:h-full sm:w-1/2">
                    <img
                      src={project.coverImage}
                      alt={project.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div> <br />
                    <ArrowBadge />
                  </div>
                </Link>
              </motion.div>
            );
          }

          // Layout CHICO
          return (
            <motion.div key={project.slug} {...motionProps} className={spanClass}>
              <Link href={`/proyectos/${project.slug}`} className={`${baseCard} flex h-full flex-col`}>
                <div className="relative aspect-square overflow-hidden rounded-lg">
                  <img
                    src={project.coverImage}
                    alt={project.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-base font-bold text-vino">
                      {project.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-sand px-2 py-0.5 text-[10px] text-clay"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowBadge />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}