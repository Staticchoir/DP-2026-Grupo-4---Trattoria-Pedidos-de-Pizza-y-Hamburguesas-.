/**
 * Estados por los que pasa un pedido. Antes vivía dentro del
 * Observer (OrderSubject); al quitar ese patrón, queda como un
 * dato simple que usan App.jsx y OrderTracking.jsx.
 */
export const ORDER_STATUSES = ["Recibido", "Preparando", "Listo", "Entregado"];
