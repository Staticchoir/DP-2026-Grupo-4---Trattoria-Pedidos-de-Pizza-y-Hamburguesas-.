/**
 * Único punto de entrada para crear productos. El resto de la app
 * llama ProductFactory.createProduct(type) sin saber qué clase
 * concreta (Pizza o Burger) se construye por dentro.
 */
/**
 * FACTORY METHOD (creacional)
 */
export class ProductComponent {
  constructor(name, image) {
    this.name = name;
    this.image = image;
  }
  getDescription() {
    throw new Error("getDescription debe implementarse en la subclase.");
  }
  getPrice() {
    throw new Error("getPrice debe implementarse en la subclase.");
  }
}

export class Product extends ProductComponent {
  constructor(name, basePrice, image) {
    super(name, image);
    this.basePrice = basePrice;
  }
  getDescription() {
    return this.name;
  }
  getPrice() {
    return this.basePrice;
  }
}

class Pizza extends Product {
  constructor() {
    super(
      "Pizza",
      20,
      "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=900&q=80"
    );
  }
}

class Burger extends Product {
  constructor() {
    super(
      "Hamburguesa",
      15,
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
    );
  }
}

/**
 * Este es el corazón real del Factory Method. ProductCreator no
 * sabe qué producto exacto va a crear, solo define que cualquier
 * creador tiene que tener un método createProduct. Cada subclase
 * concreta, PizzaCreator y BurgerCreator, es la que finalmente
 * decide y sobrescribe ese método para devolver su propio producto.
 */
class ProductCreator {
  createProduct() {
    throw new Error("createProduct debe implementarse en la subclase.");
  }
}

class PizzaCreator extends ProductCreator {
  createProduct() {
    return new Pizza();
  }
}

class BurgerCreator extends ProductCreator {
  createProduct() {
    return new Burger();
  }
}

const CREATORS = {
  pizza: new PizzaCreator(),
  burger: new BurgerCreator(),
};

/**
 * Punto de entrada que usa el resto de la app. Por fuera se ve
 * igual que antes, ProductFactory.createProduct(type), pero por
 * dentro ya no decide con un switch, delega en el creador que
 * corresponde y es ese creador el que arma el producto.
 */
export class ProductFactory {
  static createProduct(type) {
    const creator = CREATORS[type];
    if (!creator) {
      throw new Error(`Tipo de producto no soportado: "${type}". Tipos disponibles: pizza, burger.`);
    }
    return creator.createProduct();
  }
  static isSupportedType(type) {
    return Boolean(CREATORS[type]);
  }
}
