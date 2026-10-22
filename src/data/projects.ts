import type { Project } from "@/types/project";

/**
 * Project content. Descriptions and features come from the owner's official
 * project brief; every feature and technology was also checked against the
 * public site and repositories (package.json, source tree, API controllers)
 * on 2026-10-22. Screenshots in /public/images/projects were captured from the
 * live sites that day.
 */
export const projects: Project[] = [
  {
    slug: "cercatrova",
    index: "01",
    name: "CercaTrova",
    featured: true,
    category: "fullstack",
    year: "2025 — 2026",
    tagline: {
      es: "Plataforma web inmobiliaria",
      en: "Real estate web platform",
    },
    location: {
      es: "Córdoba Capital, Argentina",
      en: "Córdoba, Argentina",
    },
    summary: {
      es: "Plataforma inmobiliaria desarrollada para centralizar la publicación y exploración de propiedades, facilitar la búsqueda de inmuebles y ofrecer herramientas de gestión para usuarios y administradores.",
      en: "A real estate platform built to bring property listings and discovery into one place, make finding a home easier, and give both users and administrators the tools to manage it.",
    },
    description: {
      es: [
        "CercaTrova es una plataforma inmobiliaria orientada al mercado de Córdoba Capital. Su objetivo es ofrecer una experiencia digital que permita descubrir propiedades, consultar sus características y encontrar opciones de manera ágil, mientras proporciona herramientas de gestión para administrar el catálogo inmobiliario.",
        "El sitio incorpora un catálogo de propiedades con filtros específicos, búsqueda rápida y una página de detalle para cada inmueble. Además, cuenta con una sección de publicaciones multimedia, compuesta por imágenes y videos, pensada para generar contenido de valor y mostrar las propiedades de una forma más dinámica.",
        "La plataforma también contempla un sistema de usuarios con paneles de gestión y funcionalidades de interacción. Desde el panel administrativo se pueden gestionar las propiedades y administrar usuarios. Por su parte, los usuarios disponen de herramientas para interactuar con las publicaciones, como comentar propiedades y marcar sus favoritas mediante «Me gusta», además de acceder a un sistema de notificaciones.",
      ],
      en: [
        "CercaTrova is a real estate platform built for the Córdoba market. It gives people a fast, straightforward way to discover properties, check their details and compare options, while giving the agency the tools it needs to manage its listings.",
        "The site combines a property catalogue with targeted filters, quick search and a dedicated page for every listing. A multimedia posts section, with images and video, adds useful content and shows properties in a more engaging way.",
        "It also includes user accounts with their own dashboards and interaction features. From the admin panel, the agency manages properties and users. Registered users can comment on properties, save their favourites with a “like” and keep up to date through notifications.",
      ],
    },
    approach: {
      es: "Construir una plataforma inmobiliaria que vaya más allá de un catálogo estático, integrando búsqueda de propiedades, contenido multimedia, interacción entre usuarios y herramientas de administración en una misma experiencia digital. El proyecto combina experiencia de usuario, organización de información y funcionalidades de gestión para responder tanto a las necesidades de quienes buscan propiedades como a las de quienes administran la plataforma.",
      en: "To build a real estate platform that goes beyond a static catalogue, bringing property search, multimedia content, user interaction and admin tools together in a single experience. The project balances user experience, information architecture and management features to serve both the people looking for a property and the team running the platform.",
    },
    features: [
      {
        title: { es: "Exploración inmobiliaria", en: "Property discovery" },
        items: {
          es: [
            "Catálogo de propiedades",
            "Búsqueda rápida y filtros específicos",
            "Página individual con el detalle de cada propiedad",
            "Navegación organizada para facilitar el descubrimiento de inmuebles",
          ],
          en: [
            "Property catalogue",
            "Quick search and targeted filters",
            "A dedicated detail page for every property",
            "Clear navigation that makes properties easy to discover",
          ],
        },
      },
      {
        title: { es: "Publicaciones y contenido multimedia", en: "Posts and multimedia" },
        items: {
          es: [
            "Sección de publicaciones con imágenes y videos",
            "Contenido dinámico para presentar propiedades y aportar información de valor",
            "Interacción con las publicaciones según los permisos de cada usuario",
          ],
          en: [
            "Posts section with images and video",
            "Dynamic content that showcases properties and adds useful information",
            "Interaction with posts based on each user’s permissions",
          ],
        },
      },
      {
        title: { es: "Gestión de usuarios", en: "User features" },
        items: {
          es: [
            "Panel de usuario para acceder a las funcionalidades de la plataforma",
            "Comentarios en propiedades",
            "Propiedades marcadas con «Me gusta»",
            "Sistema de notificaciones",
          ],
          en: [
            "User dashboard to access the platform’s features",
            "Comments on properties",
            "“Like” properties to save them as favourites",
            "Notification system",
          ],
        },
      },
      {
        title: { es: "Panel de administración", en: "Admin panel" },
        items: {
          es: [
            "Alta y modificación de propiedades",
            "Gestión del catálogo inmobiliario",
            "Administración de usuarios, incluida su baja",
            "Notificaciones para el administrador",
          ],
          en: [
            "Create and edit properties",
            "Manage the property catalogue",
            "User management, including account removal",
            "Admin notifications",
          ],
        },
      },
    ],
    role: {
      es: "Desarrollé el frontend en Next.js, la API REST en NestJS y el modelo de datos en PostgreSQL.",
      en: "I built the Next.js frontend, the NestJS REST API and the PostgreSQL data model.",
    },
    decisions: {
      es: [
        "Autenticación con JWT y revocación real de sesiones, más guards de roles que separan usuario y administrador.",
        "Moneda por propiedad (ARS o USD) y expensas siempre en pesos, modeladas con migraciones de TypeORM.",
        "Orden explícito de imágenes con una regla fija: la portada siempre es la primera, y el reordenamiento corre dentro de una transacción.",
        "Imágenes y videos alojados en Cloudinary; emails transaccionales con reintentos y registro de envíos fallidos.",
        "Tests de autorización con Jest, cabeceras de seguridad con Helmet y límite de peticiones.",
      ],
      en: [
        "JWT authentication with real session revocation, plus role guards that separate users from admins.",
        "Per-property currency (ARS or USD) with building fees always in pesos, modelled through TypeORM migrations.",
        "Explicit image ordering with one fixed rule: the cover always comes first, and reordering runs inside a transaction.",
        "Images and video hosted on Cloudinary; transactional emails with retries and a log of failed deliveries.",
        "Authorization tests with Jest, security headers with Helmet and request rate limiting.",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "React Hook Form",
      "Zod",
      "Recharts",
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "JWT · Passport",
      "Google OAuth",
      "Cloudinary",
      "SendGrid",
      "Jest",
    ],
    cover: {
      src: "/images/projects/cercatrova/home-desktop.webp",
      width: 1920,
      height: 1200,
      device: "desktop",
      alt: {
        es: "Portada de Inmobiliaria CercaTrova en escritorio: navegación, titular «Viví donde todo sucede» sobre una vista aérea de Córdoba y botones para ver propiedades.",
        en: "CercaTrova home page on desktop: navigation, the headline “Viví donde todo sucede” over an aerial view of Córdoba, and buttons to browse properties.",
      },
    },
    gallery: [
      {
        src: "/images/projects/cercatrova/home-mobile.webp",
        width: 780,
        height: 1688,
        device: "mobile",
        alt: {
          es: "Portada de CercaTrova en un celular.",
          en: "CercaTrova home page on a phone.",
        },
      },
    ],
    liveUrl: "https://inmobiliariacercatrova.com/",
    repos: [
      {
        label: { es: "Repositorio frontend", en: "Frontend repository" },
        url: "https://github.com/MatiasNDiaz/cercatrova-front",
      },
      {
        label: { es: "Repositorio backend", en: "Backend repository" },
        url: "https://github.com/MatiasNDiaz/CercaTrova-Back",
      },
    ],
  },
  {
    slug: "auris",
    index: "02",
    name: "AURIS",
    featured: true,
    category: "frontend",
    year: "2026",
    tagline: {
      es: "Espacio de salud y bienestar",
      en: "Health and wellbeing centre",
    },
    summary: {
      es: "Plataforma web diseñada para presentar un espacio de salud y bienestar, dar visibilidad a sus servicios y profesionales, y facilitar el contacto entre el centro y las personas interesadas en recibir atención.",
      en: "A website for a health and wellbeing centre that showcases its services and professionals, and makes it easy for people looking for care to get in touch.",
    },
    description: {
      es: [
        "AURIS es una experiencia digital desarrollada para un espacio de salud y bienestar personal. La plataforma permite conocer las distintas áreas de atención, explorar los servicios disponibles y descubrir al equipo de profesionales que forma parte del espacio.",
        "Cada profesional cuenta con una página de detalle propia, donde se puede presentar su perfil y brindar información relevante para quienes buscan atención. El sitio también incorpora un recorrido por el espacio, una sección de contacto y accesos directos a WhatsApp para facilitar las consultas y la solicitud de turnos.",
        "El proyecto busca combinar una presentación visual cuidada con una navegación clara, transmitiendo cercanía, confianza y profesionalismo desde el primer contacto.",
      ],
      en: [
        "AURIS is a digital experience built for a health and personal wellbeing centre. Visitors can learn about its areas of care, explore the services on offer and meet the team of professionals who work there.",
        "Every professional has their own profile page with the information people need when choosing who to see. The site also includes a tour of the space, a contact section and direct WhatsApp links for questions and appointment requests.",
        "The goal was to pair a carefully crafted visual presentation with clear navigation, conveying warmth, trust and professionalism from the very first visit.",
      ],
    },
    approach: {
      es: "Diseñar una experiencia digital clara, accesible y visualmente coherente con la identidad de un espacio de salud, facilitando el descubrimiento de servicios y el contacto con sus profesionales.",
      en: "To design a clear, accessible digital experience that feels true to the identity of a health centre, making it easy to discover services and reach its professionals.",
    },
    features: [
      {
        items: {
          es: [
            "Presentación de los servicios y las áreas de atención",
            "Sección dedicada al equipo de profesionales",
            "Página individual de detalle para cada profesional",
            "Recorrido visual por el espacio",
            "Página de contacto con vías directas de comunicación",
            "Acceso a WhatsApp para consultas y solicitudes de turnos",
            "Diseño adaptable a celulares, tablets y computadoras",
          ],
          en: [
            "Services and areas of care",
            "A section dedicated to the team of professionals",
            "An individual profile page for every professional",
            "A visual tour of the space",
            "Contact page with direct ways to get in touch",
            "WhatsApp links for questions and appointment requests",
            "Responsive design for phones, tablets and desktops",
          ],
        },
      },
    ],
    role: {
      es: "Desarrollo frontend completo: arquitectura en Next.js, maquetación responsive, animaciones, optimización para móviles y un pipeline propio de imágenes y video.",
      en: "End-to-end frontend development: Next.js architecture, responsive layout, animation, mobile optimisation and a custom image and video pipeline.",
    },
    decisions: {
      es: [
        "Datos del centro (teléfonos, dirección, horarios) centralizados en un archivo de configuración tipado.",
        "Script propio que convierte los originales a WebP y MP4 livianos antes del build; los originales no se versionan.",
        "Fuentes autoalojadas con next/font para evitar pedidos externos en tiempo de ejecución.",
        "Formulario con React Hook Form y Zod que compone el mensaje para WhatsApp, sin necesidad de backend.",
        "Páginas de servicios y profesionales generadas a partir de rutas dinámicas, con sitemap y robots desde el App Router.",
      ],
      en: [
        "Centre details (phones, address, opening hours) centralised in a single typed config file.",
        "A custom script converts originals into lightweight WebP and MP4 before each build; originals stay out of version control.",
        "Self-hosted fonts through next/font, so there are no external requests at runtime.",
        "A React Hook Form + Zod form that composes the WhatsApp message, with no backend needed.",
        "Service and professional pages generated from dynamic routes, with sitemap and robots from the App Router.",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Framer Motion",
      "React Hook Form",
      "Zod",
      "Sharp",
    ],
    cover: {
      src: "/images/projects/auris/home-desktop.webp",
      width: 1920,
      height: 1200,
      device: "desktop",
      alt: {
        es: "Portada de AURIS en escritorio: titular «Tu salud bucal, cuidada en serio», carrusel de especialidades y botones para conocer los servicios o escribir por WhatsApp.",
        en: "AURIS home page on desktop: the headline “Tu salud bucal, cuidada en serio”, a specialties carousel and buttons to explore services or get in touch on WhatsApp.",
      },
    },
    gallery: [
      {
        src: "/images/projects/auris/home-mobile.webp",
        width: 780,
        height: 1688,
        device: "mobile",
        alt: {
          es: "Portada de AURIS en un celular.",
          en: "AURIS home page on a phone.",
        },
      },
    ],
    liveUrl: "https://www.espacioauris.com/",
    repos: [
      {
        label: { es: "Repositorio", en: "Repository" },
        url: "https://github.com/MatiasNDiaz/auris-frontend",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

export function hostOf(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}
