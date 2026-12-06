# De "sin patrones" a 3 patrones — qué cambió y por qué

Este documento compara el código **antes** (sin ningún patrón de diseño,
todo a mano con if/else) y **después** (3 patrones: Factory Method,
Decorator, Strategy, en la raíz del repositorio).

## 1. Factory Method

**Antes:** `getBaseProduct()` en `src/data/products.js`, con un if/else por tipo.

```js
// sin-patrones/src/data/products.js (ANTES)
export function getBaseProduct(type) {
  if (type === "pizza") return PRODUCTS.pizza;
  if (type === "burger") return PRODUCTS.burger;
  throw new Error(`Tipo de producto no soportado: ${type}`);
}
```

**Después:** una fábrica dedicada que encapsula esa decisión.

```js
// src/patterns/creational/ProductFactory.js (DESPUÉS)
export class ProductFactory {
  static createProduct(type) {
    if (type === "pizza") return new Pizza();
    if (type === "burger") return new Burger();
    throw new Error(`Tipo de producto no soportado: ${type}`);
  }
}
```

## 2. Decorator

**Antes:** un `forEach` dentro de `App.jsx` que suma el precio de cada
topping directo al total, sin ninguna clase que represente "producto con
toppings".

```js
// sin-patrones/src/App.jsx (ANTES)
const catalog = TOPPINGS_BY_TYPE[type] ?? {};
toppings.forEach((name) => {
  total += catalog[name] ?? 0;
});
```

**Después:** cada topping envuelve el producto anterior en una capa
nueva (Decorator), sumando precio y descripción sin tocar la clase base.

```js
// src/patterns/structural/ToppingDecorator.js (DESPUÉS)
export class ToppingDecorator {
  constructor(product, toppingName) {
    this.product = product;
    this.toppingName = toppingName;
  }
  getPrice() { return this.product.getPrice() + this.getToppingPrice(); }
  getDescription() { return `${this.product.getDescription()} + ${this.toppingName}`; }
}
```

## 3. Strategy

**Antes:** `pay()` en `src/data/payments.js`, con un if/else por método de pago.

```js
// sin-patrones/src/data/payments.js (ANTES)
export function pay(methodId, amount) {
  if (methodId === "card") return `Pago con tarjeta por S/ ${amount.toFixed(2)} aprobado.`;
  if (methodId === "cash") return `Paga S/ ${amount.toFixed(2)} en efectivo al recibir tu pedido.`;
  if (methodId === "yape") return `Pago con Yape por S/ ${amount.toFixed(2)} confirmado.`;
  throw new Error("Selecciona un método de pago.");
}
```

**Después:** cada método de pago es una clase intercambiable con su
propio `pay()`.

```js
// src/patterns/behavioral/PaymentStrategy.js (DESPUÉS)
export class CardPaymentStrategy extends PaymentStrategy {
  pay(amount) { return `Pago con tarjeta por S/ ${amount.toFixed(2)} aprobado.`; }
}
```

## Resultado

- La app funciona exactamente igual para quien la usa: mismo flujo, mismos
  pasos, mismo seguimiento del pedido.
- Con patrones: agregar un producto, un topping con lógica especial o un
  método de pago nuevo no requiere tocar código que ya funciona.
- Sin patrones: cada caso nuevo obliga a editar las mismas funciones
  (`getBaseProduct`, el `forEach` de toppings, `pay`), con el riesgo de
  romper los casos existentes.
