/**
 * Configuración del sitio - EDITAR ACÁ los datos reales.
 */
export const siteConfig = {
  name: 'Planta Zen',
  tagline: 'Encontrá tu planta.',
  description: 'Catálogo de plantas y macetas disponibles de Planta Zen. Consultá precios y cuidados básicos.',
  location: 'Retiro en Colegiales, CABA',
  delivery: 'Envíos coordinados',
  // WhatsApp real: 11 2350 0656 (formato internacional sin + ni espacios)
  whatsappNumber: '5491123500656',
  whatsappDisplay: '11 2350 0656',
  // Instagram real (solo IG + WhatsApp, sin Facebook)
  instagramHandle: '@plantazen.shop',
  instagramUrl: 'https://www.instagram.com/plantazen.shop/',
  currency: 'ARS',
};

export function formatPrice(cents: number): string {
  return '$\u00a0' + new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function formatPricePlain(cents: number): string {
  // Para mensajes de WhatsApp (sin espacio raro)
  return '$' + new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}
