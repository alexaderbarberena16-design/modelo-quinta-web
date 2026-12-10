/**
 * Configuración central de la propiedad.
 *
 * Todo lo variable del sitio (nombre, eslogan, ubicación, WhatsApp, textos SEO)
 * vive aquí. Para adaptar la demo a otra quinta, cambia SOLO este archivo.
 */

export const quintaConfig = {
  /** Nombre de la propiedad */
  nombre: "Quinta El Mirador",

  /**
   * Nombre en el título grande de portada y en el logo, partido en dos líneas.
   * Se usa así para conservar el diseño tipográfico actual.
   */
  nombreLineas: ["Quinta", "El Mirador"],

  /** Eslogan / subtítulo de portada */
  eslogan:
    "Tu espacio privado de descanso con piscina, áreas verdes y ambiente familiar",

  /** Texto corto de ubicación que se muestra en la interfaz */
  ubicacion: "Carretera a Masaya / San Juan del Sur, Nicaragua",

  /** Enlace de Google Maps (búsqueda, place ID o coordenadas) */
  maps:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("San Juan del Sur, Nicaragua"),

  /** Teléfono visible. Déjalo vacío ("") para ocultarlo. Ej: "+505 8888 8888" */
  telefono: "+505 8583 0712",

  /**
   * WhatsApp con código de país, sin "+" ni espacios.
   * Ej: "50577778888"
   */
  whatsapp: "50585830712",

  /** Mensaje predeterminado al tocar cualquier botón de reserva */
  mensajeWhatsapp:
    "Hola, vi el modelo web de la quinta y me gustaría cotizar una página así para mi propiedad.",

  /** URL oficial del sitio (para las etiquetas og:url / og:image) */
  sitioUrl: "https://demo-web-casa-de-playa.vercel.app",

  /** Aviso discreto de demostración en la parte superior */
  avisoDemo:
    "Sitio Modelo de Demostración · Personalizable con las fotos, ubicación y dominio de tu propiedad",
};

/** Título de la pestaña y de la vista previa al compartir (SEO / WhatsApp) */
export const seo = {
  title: "Quinta El Mirador | Modelo Web para Quintas y Casas de Playa",
  description:
    "Quinta El Mirador: sitio modelo con piscina, áreas verdes y reservas por WhatsApp. Personalizable con tus fotos, ubicación y dominio.",
  ogTitle: "Quinta El Mirador | Modelo Web para Quintas y Casas de Playa",
  ogDescription:
    "Modelo web para quintas, fincas y casas de playa en Nicaragua. Personalizable con tus fotos, ubicación y dominio.",
};

/** Enlace de WhatsApp con el mensaje predeterminado */
export const WA = `https://wa.me/${quintaConfig.whatsapp}?text=${encodeURIComponent(
  quintaConfig.mensajeWhatsapp,
)}`;

/** Enlace de Google Maps */
export const MAPS = quintaConfig.maps;

/** Teléfono (vacío si no está configurado) */
export const PHONE = quintaConfig.telefono;

/** Marca partida en dos líneas, usada por el logo y la portada */
export const nombreLinea1 = quintaConfig.nombreLineas[0] ?? quintaConfig.nombre;
export const nombreLinea2 = quintaConfig.nombreLineas[1] ?? "";
