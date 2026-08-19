"use client";

import { motion } from "framer-motion";


export default function Hero() {
  return (
    <section
      id="hero"
      className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-[1fr_1.4fr_1fr]"
    >
      {/* Imagen izquierda */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative hidden h-full w-full overflow-hidden lg:block"
      >
        <img
          src="/img/img3.jpg"
          alt=""
          className="h-full w-full object-cover "
        />
      </motion.div>

      {/* Panel central oscuro */}
      <div className="flex flex-col justify-between bg-neutral-950 px-8 py-10 sm:px-14 sm:py-16">
        {/* Fila superior */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-start justify-between text-xl tracking-widest text-white/70"
        >  
          <span>Uriel Almaguer Arias</span>
          <span className="text-right leading-relaxed">
            PORTAFOLIO
            <br />
            <span className="font-semibold text-white">DE TRABAJOS</span>
          </span>
        </motion.div>

        {/* Bloque central de título */}
        <div className="flex flex-col items-center py-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-xl italic text-white/80 sm:text-2xl"
          >
            Full-Stack Developer & Multimedia Designer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-1 font-serif text-6xl font-bold uppercase tracking-tight text-white sm:text-7xl"
          >
            Portafolio
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-4 text-sm tracking-[0.3em] text-white/60"
          >
            Ideas que cobran vida en pantalla
          </motion.p>

          
          <a href="#contact" className="mt-6 rounded-lg bg-white px-6 py-3 text-center text-sm font-semibold text-black hover:bg-gray-200">
            Contacto
          </a> <br />

          <a href="#projects" className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Ver Proyectos
          </a>
        </div>

        {/* Fila inferior */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center"
        >
          <p className="text-center max-w-xs text-xs leading-relaxed text-white/50">
              Estudiante de Multimedia y Animación Digital, 
              freelance en desarrollo web y diseño. 
              Multimedia Designer, del concepto a la pantalla.
          </p>
          <span className="whitespace-nowrap text-xs text-white/50">
          </span>
        </motion.div>
      </div>

      {/* Imagen derecha */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative hidden h-full w-full overflow-hidden lg:block"
      >
        <img
          src="/img/Img2.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>
    </section>
  );
}