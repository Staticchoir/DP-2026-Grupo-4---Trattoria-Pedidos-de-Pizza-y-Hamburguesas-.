/**
 * STRATEGY (comportamiento)
 */
export class PaymentStrategy {
  id = "base";
  label = "Sin definir";
  pay(amount) {
    throw new Error("Cada forma de pago debe implementar su propio método pay.");
  }
}

export class CardPaymentStrategy extends PaymentStrategy {
  id = "card";
  label = "Tarjeta";
  pay(amount) {
    return `Pago con tarjeta por S/ ${amount.toFixed(2)} aprobado.`;
  }
}

export class CashPaymentStrategy extends PaymentStrategy {
  id = "cash";
  label = "Efectivo";
  pay(amount) {
    return `Paga S/ ${amount.toFixed(2)} en efectivo al recibir tu pedido.`;
  }
}

export class YapePaymentStrategy extends PaymentStrategy {
  id = "yape";
  label = "Yape";
  pay(amount) {
    return `Pago con Yape por S/ ${amount.toFixed(2)} confirmado.`;
  }
}
