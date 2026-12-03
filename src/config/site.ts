/**
 * Configuración de Marca e Identidad de UPII
 *
 * Fuente única de verdad para el emblema 3D / renders optimizados de UPII,
 * cabecera, cortina de bienvenida, portada y página 404.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const siteBrand = {
  // Nuevo emblema oficial UPII (serpiente emplumada + monograma UP)
  upiiLogo96Avif: `${base}/images/brand/upii-emblem-96.avif`,
  upiiLogo96Webp: `${base}/images/brand/upii-emblem-96.webp`,
  upiiLogo256Avif: `${base}/images/brand/upii-emblem-256.avif`,
  upiiLogo256Webp: `${base}/images/brand/upii-emblem-256.webp`,
  upiiLogo512Avif: `${base}/images/brand/upii-emblem-512.avif`,
  upiiLogo512Webp: `${base}/images/brand/upii-emblem-512.webp`,
  upiiMedallionUrl: `${base}/images/brand/upii-medallion-256.png`,
  upiiModelUrl: `${base}/models/upii-emblem.glb`,
  upiicsaArModelUrl: `${base}/models/upiicsa-ar.glb`,
  upiiLogoAlt: 'Emblema oficial UPII — Serpiente emplumada (UPIICSA — IPN)',

  // Escudos institucionales (conservados para la sección de Identidad IPN)
  ipnLogoUrl: `${base}/ipn_logo.svg`,
  ipnLogoAlt: 'Escudo Oficial IPN',
  upiicsaLogoUrl: `${base}/upiicsa_logo.svg`,
  upiicsaLogoAlt: 'Escudo Oficial UPIICSA',

  // Compatibilidad con referencias previas
  logoUrl: `${base}/images/brand/upii-emblem-256.webp`,
  logoAlt: 'Emblema oficial UPII — Serpiente emplumada',

  // Títulos y subtítulos principales
  title: 'UPII',
  badge: 'UPIICSA',
  institution: 'INSTITUTO POLITÉCNICO NACIONAL',
  campus: 'UPIICSA',

  subtitle: {
    es: 'HERRAMIENTAS MULTIMEDIA',
    en: 'MULTIMEDIA TOOLS',
  },

  welcomeTitle: {
    es: 'Bienvenido a UPII',
    en: 'Welcome to UPII',
  },

  welcomeButton: {
    es: 'Ingresar',
    en: 'Enter',
  },
};
