/**
 * Formas de pago, resueltas con un if/else (sin Strategy).
 * Cada vez que se agrega una forma de pago nueva, hay que tocar
 * esta misma función.
 */
export const PAYMENT_METHODS = [
  { id: "card", label: "Tarjeta" },
  { id: "cash", label: "Efectivo" },
  { id: "yape", label: "Yape" },
];

export function pay(methodId, amount) {
  if (methodId === "card") {
    return `Pago con tarjeta por S/ ${amount.toFixed(2)} aprobado.`;
  }
  if (methodId === "cash") {
    return `Paga S/ ${amount.toFixed(2)} en efectivo al recibir tu pedido.`;
  }
  if (methodId === "yape") {
    return `Pago con Yape por S/ ${amount.toFixed(2)} confirmado.`;
  }
  throw new Error("Selecciona un método de pago.");
}
