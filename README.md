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

## El problema

Armar un pedido tiene muchas variables que cambian juntas: el tipo de
producto (pizza o hamburguesa), su tamaño, masa y salsa, los ingredientes
extra que el cliente agrega uno por uno, y la forma de pago elegida
(tarjeta, efectivo o Yape). Escrito sin ninguna estructura, cada una de
estas variables termina resuelta con un bloque de `if/else` repetido en
varias partes del código: agregar un producto nuevo, un topping con lógica
especial o una forma de pago distinta obliga a tocar ese mismo bloque una
y otra vez.

Para evitar eso, el proyecto aplica 3 patrones de diseño, cada uno
responsable de una sola de esas decisiones.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173` en el navegador.

## Comparación: sin patrones vs. con patrones

La carpeta [`sin-patrones/`](sin-patrones/) contiene la misma aplicación,
pero sin ningún patrón de diseño: todo lo que un patrón resolvería está
escrito a mano, con `if/else`. Sirve para comparar lado a lado con el
código de la raíz del repositorio (que sí aplica Factory Method, Decorator
y Strategy) y ver exactamente qué cambia en el código al introducir cada
patrón. El detalle archivo por archivo está en
[`sin-patrones/docs/CAMBIOS-PATRONES.md`](sin-patrones/docs/CAMBIOS-PATRONES.md).

## Patrones de diseño aplicados

El proyecto usa 3 patrones, uno por categoría. La versión anterior (6 patrones)
y el porqué de cada cambio están documentados en
[`docs/CAMBIOS-PATRONES.md`](docs/CAMBIOS-PATRONES.md).

| Patrón | Categoría | Archivo | Problema que resuelve |
|---|---|---|---|
| Factory Method | Creacional | `src/patterns/creational/ProductFactory.js` | Crea el producto base (pizza o hamburguesa) sin que el resto de la app conozca la clase concreta. |
| Decorator | Estructural | `src/patterns/structural/ToppingDecorator.js` | Agrega ingredientes extra al producto ya construido, sumando precio y descripción sin modificar su clase. |
| Strategy | Comportamiento | `src/patterns/behavioral/PaymentStrategy.js` | Permite elegir el método de pago (tarjeta, efectivo, Yape) sin condicionales en el resto del código. |

El diagrama de clases de los 3 patrones (con el rol de cada clase: Creator,
ConcreteCreator, Product, Decorator, Strategy, ConcreteStrategy) está en
[`docs/diagrama-clases.svg`](docs/diagrama-clases.svg).

## Capturas del programa funcionando

| | |
|---|---|
| ![Landing](docs/b0170bd3-505b-4a6c-97cc-3cea559a6dc9.png) Portada | ![Producto](docs/b8d3240e-88bb-4905-b285-c2c3aa77c22f.png) Elegir producto |
| ![Toppings](docs/8f597820-237a-4910-abc3-0cafcafbb726.png) Ingredientes | ![Dirección](docs/6c702570-40a2-41d0-bec8-ec93104fdb3c.png) Dirección de entrega |
| ![Pago](docs/8804485c-4ee2-483d-bb6d-216b19bdf9c8.png) Método de pago | ![Revisión](docs/ba23b3c9-4488-414f-be77-e9c867d9b46e.png) Revisión del pedido |
| ![Seguimiento](docs/cf8f621a-feb7-49b2-afb1-f6d98ba0e59a.png) Seguimiento en vivo | |

## Corrección de la Entrega 1

En la Entrega 1 se implementaron 6 patrones (se sumaban Builder, Facade y
Observer). Con permiso del profesor, se redujo a 3 — uno por categoría
(creacional, estructural, comportamiento) — para que el proyecto sea más
simple de sustentar y mantener, sin perder funcionalidad. El detalle de
qué cambió en cada patrón eliminado está en
[`docs/CAMBIOS-PATRONES.md`](docs/CAMBIOS-PATRONES.md).

## Estructura del proyecto

```
src/
├── patterns/      # Lógica de los patrones de diseño
├── components/    # Interfaz (React)
├── data/          # Catálogos, precios y datos simples
├── utils/         # Acceso a localStorage
└── styles/        # Hojas de estilo

sin-patrones/      # Misma app, sin patrones de diseño (comparación)
```

## Limitaciones conocidas

- El pago es simulado: no se conecta a una pasarela real.
- El inicio de sesión usa solo el número de celular, sin contraseña.
- Los datos se guardan en `localStorage` del navegador, no en un servidor.
