// lib/site.js
// Single source of truth for site identity. Change it here, not in each file.

export const SITE = {
  name: "Udit Kumar Tiwari",
  shortName: "Udit Tiwari",
  domain: "udittiwari.in",
  url: "https://udittiwari.in",
  title: "Udit Kumar Tiwari | Full Stack Developer & AI Specialist",
  description:
    "Official portfolio of Udit Kumar Tiwari, Full Stack Developer specializing in React, Next.js & AI applications. Explore projects, tech stack & experience.",
  ogImage: {
    url: "/og-image.jpg",
    width: 1200,
    height: 1200,
    type: "image/jpeg",
    alt: "Udit Kumar Tiwari - Full Stack Developer & AI Specialist",
  },
};

// Shared Open Graph fields. A page that sets its own `openGraph` replaces the
// whole object, so spread this first and then override what you need.
export const OPEN_GRAPH = {
  title: SITE.title,
  description: SITE.description,
  siteName: SITE.name,
  locale: "en_US",
  type: "website",
  images: [SITE.ogImage],
};