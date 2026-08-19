import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { projects } from "@/app/data/projects";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-sabia/40 px-8 py-16 sm:px-14 sm:py-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-clay transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a proyectos
      </Link>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
        {/* Sidebar fijo */}
        <div className="relative lg:bg-sabia/50 lg:-mx-8 lg:px-8">
        <aside className="lg:sticky lg:top-16 lg:h-fit">
          <span className="text-xs tracking-widest text-clay">
            ( DETALLE DEL PROYECTO )
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-vino sm:text-4xl">
            {project.name}
          </h1>

          <p className="mt-6 text-sm leading-relaxed text-clay">
            {project.shortDesc}
          </p>

          <div className="mt-8">
            <h2 className="text-xs tracking-widest text-gold">
              ( HABILIDADES USADAS )
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-sand px-3 py-1 text-xs text-clay"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.link !== "#" && (
            
            <a  href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:opacity-80"
            >
              Ver sitio en vivo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </aside>
        </div>

        {/* Contenido scrolleable */}
        <div>
          {/* Imagen principal */}
          <div className="overflow-hidden rounded-xl">
            <img
              src={project.coverImage}
              alt={project.name}
              className="w-full object-cover"
            />
          </div>

          {/* Descripción larga */}
          <p className="mt-10 max-w-2xl text-base leading-relaxed text-clay sm:text-lg">
            {project.longDesc}
          </p>

            {/* Galería tipo collage/mosaico */}
            {project.gallery.length > 0 && (
              <div className="mt-14">
                <h2 className="text-xs tracking-widest text-clay">( GALERÍA )</h2>
                <div className="mt-4 columns-2 gap-4 sm:columns-3">
                  {project.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="mb-4 overflow-hidden rounded-lg break-inside-avoid"
                    >
                      <img
                        src={img}
                        alt={`${project.name} captura ${i + 1}`}
                        className="w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </main>
  );
}