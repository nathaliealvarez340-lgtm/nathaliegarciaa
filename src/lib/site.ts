/**
 * Configuración global del sitio.
 * Para producción define NEXT_PUBLIC_SITE_URL (p. ej. https://nathaliegarcia.com) en Vercel.
 */
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || fromVercel || 'http://localhost:3000').replace(/\/$/, '');

export const person = {
  name: 'Nathalie Garcia A.',
  tagline: 'MAKE IT UNSTOPPABLE.',
  city: 'Ciudad de México',
  country: 'México',
  timeZone: 'America/Mexico_City',
  contactHours: { from: 10, to: 20 },
} as const;

export const contactLinks = {
  linkedin: 'https://linkedin.com/in/nathaliegarciaa/',
  email: 'mailto:nathaliegarcia@maiabusiness.com',
  emailAddress: 'nathaliegarcia@maiabusiness.com',
  whatsapp: 'https://wa.me/message/PFPRRFUXS3JEN1',
  linktree: 'https://linktr.ee/nathalie.garciaa',
} as const;

/**
 * Documentos descargables. Déjalos en `null` hasta que existan los archivos reales.
 * Para activarlos, coloca los PDF en /public/documents y escribe su ruta, p. ej. '/documents/cv-nathalie-garcia.pdf'.
 * Los botones de descarga solo aparecen cuando el valor no es null.
 */
export const documents: { cv: string | null; portfolio: string | null } = {
  cv: null,
  portfolio: null,
};

/**
 * Fotografía profesional. Coloca la imagen (blanco y negro recomendada, 4:5, ≥1600 px de alto)
 * en /public/media/profile/ y escribe su ruta aquí. Mientras sea null se muestra una composición abstracta.
 */
export const profilePhoto: string | null = null;
