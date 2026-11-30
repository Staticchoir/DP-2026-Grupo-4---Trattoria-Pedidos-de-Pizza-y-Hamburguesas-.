# De 6 a 3 patrones — qué cambió y por qué

Este documento compara el código **antes** (6 patrones) y **después** (3 patrones:
Factory Method, Decorator, Strategy) de simplificar el proyecto.

## Qué se mantuvo

| Patrón | Archivo | Por qué se mantuvo |
|---|---|---|
| **Factory Method** | `src/patterns/creational/ProductFactory.js` | Crea pizza o hamburguesa sin que el resto de la app conozca la clase concreta. |
| **Decorator** | `src/patterns/structural/ToppingDecorator.js` | Agrega toppings uno por uno, sumando precio y descripción. |
| **Strategy** | `src/patterns/behavioral/PaymentStrategy.js` | Permite elegir tarjeta, efectivo o Yape sin condicionales. |

## Qué se quitó

### 1. Builder (creacional) — `ProductBuilder.js`

**Antes:** una clase que armaba el producto paso a paso (`setSize`, `setBase`, `setSauce`, `build`).

```js
// src/patterns/creational/ProductBuilder.js (ELIMINADO)
const SIZE_EXTRA = { Pequeño: 0, Mediano: 3, Grande: 6 };

export class ProductBuilder {
  constructor(baseProduct) {
    this.product = baseProduct;
    this.product.size = "Mediano";
    this.product.base = "Clásica";
    this.product.sauce = "Ninguna";
    this.product.extraCost = 0;
  }
  setSize(size) {
    this.product.extraCost += SIZE_EXTRA[size] ?? 0;
    this.product.size = size;
    return this;
  }
  setBase(base) { this.product.base = base; return this; }
  setSauce(sauce) {
    this.product.extraCost += sauce === "Ninguna" ? 0 : 2;
    this.product.sauce = sauce;
    return this;
  }
  build() {
    const product = this.product;
    const originalPrice = product.getPrice();
    product.getPrice = () => originalPrice + product.extraCost;
    product.getDescription = () =>
      `${product.name} - ${product.size}, ${product.base}, salsa ${product.sauce}`;
    return product;
  }
}

// uso en App.jsx (ANTES)
const base_ = ProductFactory.createProduct(type);
return new ProductBuilder(base_).setSize(size).setBase(base).setSauce(sauce).build();
```

**Después:** el tamaño, la masa y la salsa se aplican directo sobre el producto,
dentro de `App.jsx`, usando datos simples (`src/data/pricing.js`).

```js
// src/data/pricing.js (NUEVO)
export const SIZE_EXTRA = { Pequeño: 0, Mediano: 3, Grande: 6 };
export const SAUCE_EXTRA = 2;

// src/App.jsx (DESPUÉS)
const builtProduct = useMemo(() => {
  const product = ProductFactory.createProduct(type);
  const originalPrice = product.getPrice();
  const extraCost = (SIZE_EXTRA[size] ?? 0) + (sauce === "Ninguna" ? 0 : SAUCE_EXTRA);

  product.size = size;
  product.base = base;
  product.sauce = sauce;
  product.getPrice = () => originalPrice + extraCost;
  product.getDescription = () =>
    `${product.name} - ${size}, ${base}, salsa ${sauce}`;

  return product;
}, [type, size, base, sauce]);
```

### 2. Facade (estructural) — `CheckoutFacade.js`

**Antes:** una fachada con 4 clases internas (validación, precio, pago, registro)
detrás de un solo método, `confirmarPedido`.

```js
// src/patterns/structural/CheckoutFacade.js (ELIMINADO)
class ValidationService {
  validate(order) {
    if (!order.product) throw new Error("El pedido no tiene producto.");
    if (!order.paymentStrategy) throw new Error("Selecciona un método de pago.");
  }
}
class PricingService {
  calculateTotal(order) { return order.product.getPrice(); }
}
class PaymentProcessor {
  process(strategy, amount) { return strategy.pay(amount); }
}
class OrderRegistry {
  register(order, total) {
    return {
      id: "PED-" + Math.floor(10000 + Math.random() * 90000),
      description: order.product.getDescription(),
      total,
      time: new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }),
    };
  }
}
export class CheckoutFacade {
  constructor() {
    this.validator = new ValidationService();
    this.pricing = new PricingService();
    this.paymentProcessor = new PaymentProcessor();
    this.registry = new OrderRegistry();
  }
  confirmarPedido(order) {
    this.validator.validate(order);
    const total = this.pricing.calculateTotal(order);
    const paymentResult = this.paymentProcessor.process(order.paymentStrategy, total);
    const receipt = this.registry.register(order, total);
    return { ...receipt, paymentResult };
  }
}

// uso en App.jsx (ANTES)
const result = checkoutFacade.confirmarPedido({ product: finalProduct, paymentStrategy: strategy });
```

**Después:** esos mismos 4 pasos, escritos directo dentro de `confirmOrder()`
en `App.jsx`, sin clases intermedias.

```js
// src/App.jsx (DESPUÉS), dentro de confirmOrder()
const strategy = PAYMENT_METHODS.find((m) => m.id === paymentId);
if (!strategy) { setConfirmError("Selecciona un método de pago."); return false; }

const total = finalProduct.getPrice();
const paymentResult = strategy.pay(total);
const fullReceipt = {
  id: "PED-" + Math.floor(10000 + Math.random() * 90000),
  description: finalProduct.getDescription(),
  total,
  paymentResult,
};
```

### 3. Observer (comportamiento) — `OrderSubject.js`

**Antes:** una clase `OrderSubject` con `subscribe`, `setStatus` y notificación
a los observadores suscritos.

```js
// src/patterns/behavioral/OrderSubject.js (ELIMINADO)
export const ORDER_STATUSES = ["Recibido", "Preparando", "Listo", "Entregado"];

export class OrderSubject {
  constructor() {
    this.observers = new Set();
    this.status = ORDER_STATUSES[0];
    this.timer = null;
  }
  subscribe(observerOrCallback) { /* ... */ }
  setStatus(newStatus) {
    this.status = newStatus;
    this.observers.forEach((observer) => observer.update(this.status));
  }
  startAutoProgress(stepMs = 4000) { /* setInterval + notifica */ }
  stopAutoProgress() { /* clearInterval */ }
  reset() { /* ... */ }
}

// uso en App.jsx (ANTES)
const orderSubject = new OrderSubject();
useEffect(() => orderSubject.subscribe(setStatus), []);
orderSubject.startAutoProgress(3800);
```

**Después:** el mismo avance automático, con `useState` + `setInterval` directo
en `App.jsx`. El array de estados pasó a `src/data/orderStatuses.js`.

```js
// src/data/orderStatuses.js (NUEVO)
export const ORDER_STATUSES = ["Recibido", "Preparando", "Listo", "Entregado"];

// src/App.jsx (DESPUÉS)
const [status, setStatus] = useState(ORDER_STATUSES[0]);
const timerRef = useRef(null);

const startOrderProgress = (stepMs = 4000) => {
  stopOrderProgress();
  timerRef.current = window.setInterval(() => {
    setStatus((current) => {
      const idx = ORDER_STATUSES.indexOf(current);
      if (idx >= ORDER_STATUSES.length - 1) { stopOrderProgress(); return current; }
      return ORDER_STATUSES[idx + 1];
    });
  }, stepMs);
};
```

## Resultado

- 6 patrones → 3 patrones (uno por categoría: creacional, estructural, comportamiento).
- La app funciona exactamente igual para quien la usa: mismo flujo, mismos pasos,
  mismo seguimiento del pedido.
- Menos archivos, menos clases intermedias, más fácil de explicar en 5 minutos.
