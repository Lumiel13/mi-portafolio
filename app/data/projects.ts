// app/data/projects.ts

// El "molde" que define qué forma tiene CADA proyecto.
// Si a un proyecto le falta un campo, TypeScript te avisa.
export type Project = {
  slug: string;          // el pedacito de la URL, ej: "geko" -> /proyectos/geko
  name: string;          // nombre visible del proyecto
  shortDesc: string;     // descripción corta (la que ya usas en Projects.tsx)
  longDesc: string;      // descripción larga (para la página de detalle)
  stack: string[];       // lista de tecnologías usadas
  coverImage: string;    // imagen principal / preview (la que se ve en el grid)
  gallery: string[];     // imágenes extra para la página de detalle
  link: string;          // link al proyecto en vivo (o repo, o "#" si no aplica)
  size: "lg" | "sm" | "wide"| "full"; // qué tamaño de card usa en el grid (ya lo tenías)
};

// El array con los 4 proyectos. Todos siguen el molde "Project" de arriba.
export const projects: Project[] = [
  {
    slug: "geko",
    name: "Geko Tree Services",
    shortDesc:
      "Sitio web para una empresa de servicios de árboles con sistema de reservas, reseñas de Google, autocompletado de direcciones y optimización SEO para mejorar el posicionamiento en Google. Desarrollado con un enfoque en rendimiento, diseño responsivo y experiencia de usuario.",
    longDesc:
      "Diseñé y desarrollé una aplicación web full-stack para una empresa de servicios de árboles de Illinois EUA, utilizando Next.js y Tailwind CSS para crear una interfaz moderna, rápida y totalmente responsiva para cualquier pantalla ya sea móvil, escritorio o tableta digital. Implementé un sistema de reservas, integración de reseñas de Google, autocompletado inteligente de direcciones mediante APIs de geolocalización, formularios de contacto con envío de correos usando Resend y animaciones con Framer Motion para mejorar la experiencia del usuario. El proyecto fue optimizado para rendimiento, accesibilidad y SEO, ofreciendo una experiencia fluida tanto en dispositivos móviles como de escritorio",
    stack: ["Next.js", "Tailwind", "Framer Motion", "Resend", "Diseño Responsivo", "SEO"],
    coverImage: "/img/projects/geko.png",
    gallery: [
      "/img/projects/geko2.png",
      "/img/projects/geko3.png",
      "/img/projects/geko4.png",
      "/img/projects/geko5.png",
    ],
    link: "https://gekocontractor.com",
    size: "lg",
  },
  {
    slug: "fadiem",
    name: "FADIEM",
    shortDesc: "Desarrollo de un sitio web corporativo para FADIEM, enfocado en modernizar su presencia digital mediante una plataforma rápida, segura y optimizada para SEO, que presenta de forma clara los servicios y proyectos de la empresa.",
    longDesc:
      "Se desarrolló un sitio web corporativo para FADIEM utilizando Next.js y Tailwind CSS, priorizando el rendimiento, la accesibilidad y la experiencia del usuario. El proyecto incluyó un diseño responsive, la optimización de la arquitectura del sitio, la implementación de buenas prácticas de SEO técnico y medidas de seguridad web para mejorar el posicionamiento en buscadores y la protección del sitio. Además, se incorporó un sistema de traducción automática que detecta el idioma del navegador del usuario y adapta el contenido de forma dinámica, ofreciendo una experiencia más accesible para visitantes nacionales e internacionales. Como resultado, se obtuvo una plataforma moderna, escalable y optimizada para fortalecer la presencia digital de la empresa y facilitar el acceso a su información y servicios.",
    stack: ["HTML", "CSS", "Bootstrap", "PHP", "Responsive Web Design"],
    coverImage: "/img/projects/fadiem.png",
    gallery: ["/img/projects/fadiem2.png", 
              "/img/projects/fadiem1.png",
              "/img/projects/fadiem3.png",
              "/img/projects/fadiem4.png",
              "/img/projects/fadiem5.png",
             ],
    link: "https://fadiem.com.mx",
    size: "wide",
  },
  {
    slug: "clik-and-go",
    name: "Clik & Go",
    shortDesc:
      "Proyecto desarrollado con PHP, MySQL y Bootstrap que permite a los usuarios publicar productos, buscar, agregar a listas, inicio de sesion y registro, con un enfoque en la experiencia del usuario y la funcionalidad de comercio electrónico.",
    longDesc:
      "(Proyecto Escolar) Proyecto desarrollado con PHP, MySQL y Bootstrap que simula una plataforma de comercio electrónico donde los usuarios pueden registrarse, iniciar sesión, publicar y gestionar productos, los cuales son revisados y aprobados por un administrador antes de su publicación. La plataforma incorpora un sistema de mensajería entre compradores y vendedores con almacenamiento del historial de conversaciones, además de un sistema de categorías, búsqueda avanzada por nombre, precio y categoría, así como comentarios y calificaciones para cada publicación. El proyecto fue diseñado con un enfoque en la experiencia del usuario, la gestión eficiente de la información y el desarrollo de una plataforma de compraventa funcional, segura y escalable.",
    stack: ["PHP","MySQL","Bootstrap","JavaScript"],
    coverImage: "/img/projects/clik_1.png",
    gallery: ["/img/projects/clik_4.png",
              "/img/projects/clik_2.png",
              "/img/projects/clik_6.png",
              "/img/projects/clik_5.png",
             ],
    link: "https://github.com/urielalmaguerars/marketplace-php",
    size: "wide",
  },
    {
    slug: "mundial",
    name: "Red Social del Mundial",
    shortDesc:
      "Plataforma web tipo red social desarrollada con PHP y MySQL, inspirada en la interacción de aficionados durante un Mundial de fútbol. Permite a los usuarios registrarse, personalizar su perfil, publicar contenido, interactuar mediante comentarios y reacciones, y conectar con otros usuarios a través de un sistema de amistades.",
    longDesc:
      "(Proyecto Escolar) Proyecto desarrollado con PHP, MySQL y Bootstrap que simula una plataforma de comercio electrónico donde los usuarios pueden registrarse, iniciar sesión, publicar y gestionar productos, los cuales son revisados y aprobados por un administrador antes de su publicación. La plataforma incorpora un sistema de mensajería entre compradores y vendedores con almacenamiento del historial de conversaciones, además de un sistema de categorías, búsqueda avanzada por nombre, precio y categoría, así como comentarios y calificaciones para cada publicación. El proyecto fue diseñado con un enfoque en la experiencia del usuario, la gestión eficiente de la información y el desarrollo de una plataforma de compraventa funcional, segura y escalable.",
    stack: ["PHP","MySQL","Bootstrap","JavaScript"],
    coverImage: "/img/projects/mundial1.png",
    gallery: ["/img/projects/mundial4.png",
              "/img/projects/mundial3.png",
              "/img/projects/mundial5.png",
              "/img/projects/mundial2.png",
             ],
    link: "https://github.com/urielalmaguerars/Mundial_php",
    size: "full",
  },
];