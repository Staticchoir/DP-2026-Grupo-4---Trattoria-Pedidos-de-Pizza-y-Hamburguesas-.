# Trattoria — Pedidos de Pizza y Hamburguesas

Proyecto Final — Patrones de Diseño

## Integrantes

- Anastacio Calderón, José Santos — U25258359
- Fabián Aimar, Cervante Pizarro — U23266846
- Castillo Córdova, Cristhian Samuel — U24215473

## Descripción

Aplicación web para armar pedidos de pizza y hamburguesas: elegir tamaño,
masa, salsa e ingredientes, registrar una cuenta, pagar y hacer seguimiento
del pedido en tiempo real.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173` en el navegador.

## Patrones de diseño aplicados

**Esta versión no usa ningún patrón de diseño.** Es la línea base ("antes"),
para compararla con la versión final que sí aplica 3 patrones (Factory
Method, Decorator y Strategy).

Aquí, todo lo que un patrón resolvería está escrito a mano, con if/else:

| Lo que haría el patrón | Dónde está, sin patrón, aquí |
|---|---|
| Crear el producto (Factory Method) | `getBaseProduct()` en `src/data/products.js`, con un if/else por tipo. |
| Sumar toppings (Decorator) | Un `forEach` dentro de `App.jsx` que suma el precio de cada topping directo al total. |
| Elegir forma de pago (Strategy) | `pay()` en `src/data/payments.js`, con un if/else por método de pago. |

El problema de este enfoque: cada vez que se agrega un producto, un topping
nuevo con lógica especial, o una forma de pago, hay que volver a tocar esas
mismas funciones. Eso es justo lo que los 3 patrones de la versión final
evitan.

## Estructura del proyecto

```
src/
├── components/    # Interfaz (React)
├── data/          # Productos, toppings, pagos y precios (todo como datos/funciones simples)
├── utils/         # Acceso a localStorage
└── styles/        # Hojas de estilo
```

## Limitaciones conocidas

- El pago es simulado: no se conecta a una pasarela real.
- El inicio de sesión usa solo el número de celular, sin contraseña.
- Los datos se guardan en `localStorage` del navegador, no en un servidor.
