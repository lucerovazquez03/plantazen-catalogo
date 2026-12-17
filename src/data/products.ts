export type ProductVariant = {
  key: string;
  label: string;
  pot: string;
  color: string;
  priceCents?: number;
  photos?: number[];
  note?: string;
  available?: number;
};

export type Product = {
  id: string;
  name: string;
  pot: string;
  care: string;
  photos: number[];
  note: string;
  priceCents: number;
  available: number;
  variants?: ProductVariant[];
};

/**
 * Catálogo real de Planta Zen.
 * Precios en centavos ARS (ej. 1540000 = $15.400).
 * photos = números de archivo en public/photos/ (existen .webp y .jpg).
 */
export const products: Product[] = [
  { "id": "p9", "name": "Calathea Triostar", "pot": "Venecia N.º 14", "care": "Luz indirecta abundante. Regá al empezar a secarse la superficie; agradece humedad ambiental.", "photos": [2, 1, 7, 3, 4], "note": "", "priceCents": 1540000, "available": 1, "variants": [
    { "key": "rosa", "label": "Rosa", "pot": "Venecia N.º 14 · rosa", "color": "#d89aaa", "photos": [2, 1, 7, 3, 4], "available": 1 },
    { "key": "beige", "label": "Beige", "pot": "Venecia N.º 14 · beige", "color": "#d8c7a8", "photos": [34], "available": 1 }
  ] },
  { "id": "p11", "name": "Calathea Mil Rayas", "pot": "Venecia N.º 14 · blanca", "care": "Luz indirecta suave. Mantené el sustrato ligeramente húmedo, sin encharcar.", "photos": [10, 8, 11, 14, 5, 6, 9], "note": "", "priceCents": 1540000, "available": 1 },
  { "id": "p12", "name": "Mariana", "pot": "Venecia N.º 14 · blanca", "care": "Luz indirecta. Regá cuando se seque la capa superior y evitá corrientes frías.", "photos": [35], "note": "", "priceCents": 2765000, "available": 1 },
  { "id": "p13", "name": "Singonio Pink", "pot": "Venecia N.º 14 · negra", "care": "Buena luz indirecta para conservar el rosa. Regá cuando se seque la superficie.", "photos": [101, 102, 103, 104], "note": "", "priceCents": 1277500, "available": 1 },
  { "id": "p15", "name": "Zamioculca negra", "pot": "Milán N.º 16", "care": "Tolera luz indirecta moderada. Regá únicamente cuando el sustrato esté seco.", "photos": [38], "note": "", "priceCents": 1750000, "available": 1, "variants": [
    { "key": "azul", "label": "Azul", "pot": "Milán N.º 16 · azul", "color": "#6f93b8", "photos": [38], "note": "Maceta azul, a la izquierda.", "available": 1 },
    { "key": "rosa", "label": "Rosa", "pot": "Milán N.º 16 · rosa", "color": "#d89aaa", "photos": [38], "note": "Maceta rosa, a la derecha.", "available": 1 }
  ] },
  { "id": "p17", "name": "Palmito", "pot": "Milán N.º 16 · azul", "care": "Luz indirecta. Regá cuando la superficie se seque; evitá el sol intenso.", "photos": [16, 13, 12, 15, 17, 18, 19, 20], "note": "", "priceCents": 1575000, "available": 1 },
  { "id": "p18", "name": "Cordatum", "pot": "Milán N.º 16 · beige", "care": "Luz indirecta. Regá cuando se seque la capa superior; ideal para colgar.", "photos": [36, 37], "note": "", "priceCents": 1225000, "available": 1 },
  { "id": "p19", "name": "Peruviano", "pot": "Cerámica blanca con patas", "care": "Luz indirecta abundante. Regá cuando se seque la superficie; agradece humedad.", "photos": [22, 21, 23, 24, 25, 27], "note": "", "priceCents": 2371250, "available": 1 },
  { "id": "p20", "name": "Ficus Pandurata", "pot": "Venecia N.º 21 · blanca", "care": "Mucha luz natural indirecta. Dejá secar la capa superior entre riegos y evitá cambios bruscos.", "photos": [29, 28, 30], "note": "", "priceCents": 7560000, "available": 1 },
  { "id": "p21", "name": "Monstera", "pot": "Milán N.º 20 · blanca con plato", "care": "Luz indirecta brillante. Regá cuando se seque la parte superior y proporcioná espacio para crecer.", "photos": [39], "note": "", "priceCents": 3710000, "available": 1 },
  { "id": "p22", "name": "Monstera Deliciosa grande", "pot": "Venecia N.º 21 · rosa", "care": "Luz indirecta brillante. Regá cuando se seque la parte superior y evitá el agua acumulada.", "photos": [111, 112], "note": "", "priceCents": 3435250, "available": 1 },
  { "id": "p24", "name": "Ficus Benjamina variegado", "pot": "París N.º 18", "care": "Luz indirecta abundante. Regá al secarse la capa superior y mantené una ubicación estable.", "photos": [31, 26], "note": "", "priceCents": 1843625, "available": 1 },
  { "id": "p25", "name": "Palo de agua", "pot": "Rotomoldeada N.º 20 · blanca", "care": "Luz indirecta, sin sol fuerte. Dejá secar parcialmente el sustrato antes de regar.", "photos": [33, 32], "note": "", "priceCents": 1986250, "available": 1 },
  { "id": "p23", "name": "Peperomia", "pot": "Maceta de cerámica rosa", "care": "Luz indirecta. Dejá secar parcialmente el sustrato entre riegos; evitá el exceso de agua.", "photos": [105, 106, 107, 108, 109, 110], "note": "", "priceCents": 1758750, "available": 1 },
  { "id": "p26", "name": "Singonio Milk Confetti", "pot": "Maceta de cerámica rosa", "care": "Buena luz indirecta. Regá al secarse la capa superior; evitá el encharcamiento.", "photos": [], "note": "", "priceCents": 2283750, "available": 1 }
];
