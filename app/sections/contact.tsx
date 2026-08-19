"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check, AlertCircle } from "lucide-react";
import { contactLinks } from "@/app/data/contact";
import { sendEmail } from "@/app/actions/sendEmail";


export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const [messageLength, setMessageLength] = useState(0);
  const MAX_MESSAGE = 400;

  async function handleSubmit(formData: FormData) {
    setStatus("sending");
    const result = await sendEmail(formData);
    setStatus(result.success ? "sent" : "error");
  }


  return (
    <section id="contact" className="bg-black px-8 py-24 sm:px-14">
      <motion.span
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-xs tracking-widest text-cream/50"
      >
        ( CONTACTO )
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl"
      >
        Hablemos de tu proyecto
      </motion.h2>

      <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-2">
        {/* Columna izquierda: links directos */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
            <span className="text-xs tracking-widest text-cream/50">
              MÉTODOS DE CONTACTO
            </span>
          {contactLinks.map((link) => {
            const Icon = link.icon;
            return (
              
              <a  key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-cream/10 bg-cream/5 px-5 py-4 transition hover:bg-cream/10"
              >
                <Icon className="h-5 w-5 text-gold" />
                <div>
                  <p className="text-xs text-white">{link.label}</p>
                  <p className="text-sm text-white transition group-hover:translate-x-1">
                    {link.value}
                  </p>
                </div>
              </a>
            );
          })}
        </motion.div>

        {/* Columna derecha: formulario */}
        <motion.form
          action={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <div>
            <label className="text-xs tracking-widest text-white">
              NOMBRE
            </label>
            <input
              type="text"
              name="name"
              required
              className="mt-2 w-full rounded-lg border border-cream/10 bg-cream/5 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold"
              placeholder="Tu nombre"
            />
          </div>

          <div>
            <label className="text-xs tracking-widest text-white">
              CORREO
            </label>
            <input
              type="email"
              name="email"
              required
              className="mt-2 w-full rounded-lg border border-cream/10 bg-cream/5 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold"
              placeholder="tu@correo.com"
            />
          </div>

          <div>
            <label className="text-xs tracking-widest text-white">
              MENSAJE
            </label>
            <textarea
              name="message"
              maxLength={MAX_MESSAGE}
              required
              rows={4}
              onChange={(e) => setMessageLength(e.target.value.length)}
              className="mt-2 w-full resize-none rounded-lg border border-cream/10 bg-cream/5 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold"
              placeholder="Cuéntame sobre tu proyecto..."
            />
          </div>
          <p className="mt-1 text-right text-xs text-cream/40">
              {messageLength}/{MAX_MESSAGE}
          </p>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-ink transition hover:opacity-80 disabled:opacity-50"
          >
            {status === "sending" && "Enviando..."}
            {status === "sent" && (
              <>
                ¡Mensaje enviado! <Check className="h-4 w-4" />
              </>
            )}
            {(status === "idle" || status === "error") && (
              <>
                Enviar mensaje <Send className="h-4 w-4" />
              </>
            )}
          </button>

          {status === "error" && (
            <p className="text-sm text-red-400">
              Hubo un problema al enviar. Intenta de nuevo o escríbeme directo a mi correo.
            </p>
          )}
        </motion.form>
      </div>

      {/* Footer */}
      <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 sm:flex-row">
        <p className="text-xs text-cream/40">
          © {new Date().getFullYear()} Uriel Almaguer Arias. Todos los derechos reservados.
        </p>
        <p className="text-xs text-cream/40">
          Hecho con Next.js + Tailwind + Framer Motion
        </p>
      </div>
    </section>
  );
}