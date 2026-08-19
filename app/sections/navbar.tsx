"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Sobre mí", href: "#me" },
  { label: "Proyectos", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-sand px-8 py-4 sm:px-14">
      <div className="flex items-center justify-between">
        {/* Monograma */}
        
        <a  href="#hero"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 font-serif text-sm font-bold text-gold"
        >
          UA
        </a>

        {/* Links — desktop */}
        <nav className="hidden items-center gap-8 sm:flex">
          {navLinks.map((link) => (
            
            <a  key={link.href}
              href={link.href}
              className="text-sm text-vino transition hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botón hamburguesa — solo mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-cream sm:hidden"
          aria-label="Abrir menú"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menú desplegable — mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-4 overflow-hidden pt-6 sm:hidden"
          >
            {navLinks.map((link) => (
              
            <a    key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-cream/70 transition hover:text-cream"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}