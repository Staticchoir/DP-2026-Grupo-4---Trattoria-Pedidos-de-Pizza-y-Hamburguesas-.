/**
 * Catálogo de productos, escrito a mano (sin Factory Method).
 * Cada producto es un simple objeto con sus datos base.
 */
export const PRODUCTS = {
  pizza: {
    name: "Pizza",
    basePrice: 20,
    image:
      "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=900&q=80",
  },
  burger: {
    name: "Hamburguesa",
    basePrice: 15,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
};

export function getBaseProduct(type) {
  // Sin patrón: un simple if/switch decide qué producto devolver.
  if (type === "pizza") return PRODUCTS.pizza;
  if (type === "burger") return PRODUCTS.burger;
  throw new Error(`Tipo de producto no soportado: ${type}`);
}
