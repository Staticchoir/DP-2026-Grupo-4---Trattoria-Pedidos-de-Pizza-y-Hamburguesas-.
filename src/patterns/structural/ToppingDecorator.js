import { ProductComponent } from "../creational/ProductFactory.js";

/**
 * DECORATOR (estructural)
 */
export const TOPPINGS_BY_TYPE = {
  pizza: {
    "Queso extra": 2.5,
    "Champiñones": 2,
    "Aceitunas": 1.5,
    "Pepperoni extra": 3,
    "Piña": 1.5,
    "Cebolla morada": 1,
  },
  burger: {
    "Tocino": 3,
    "Queso cheddar": 2.5,
    "Cebolla caramelizada": 2,
    "Palta": 2.5,
    "Huevo frito": 2,
    "Jalapeños": 1,
  },
};

class ToppingDecorator extends ProductComponent {
  constructor(product, toppingName, toppingPrice) {
    super(product.name, product.image);
    this.product = product;
    this.toppingName = toppingName;
    this.toppingPrice = toppingPrice ?? 0;
  }

  getPrice() {
    return this.product.getPrice() + this.toppingPrice;
  }

  getDescription() {
    return `${this.product.getDescription()} + ${this.toppingName}`;
  }
}

export function decorateWithToppings(product, toppingNames, type) {
  const catalog = TOPPINGS_BY_TYPE[type] ?? {};
  return toppingNames.reduce(
    (decorated, toppingName) =>
      new ToppingDecorator(decorated, toppingName, catalog[toppingName]),
    product
  );
}
