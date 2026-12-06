import { useEffect, useState } from "react";
import { ORDER_STATUSES } from "../../data/orderStatuses.js";

const STATUS_COPY = {
  Recibido: "Tu pedido llegó a cocina y está en cola.",
  Preparando: "El equipo está armando tu pedido ahora mismo.",
  Listo: "Empaquetado y esperando al repartidor.",
  Entregado: "Entregado en la dirección indicada.",
};

export default function OrderTracking({ receipt, status, address, onNewOrder }) {
  const currentIndex = ORDER_STATUSES.indexOf(status);
  const [stamps, setStamps] = useState({});

  // Cada vez que el Observer notifica un nuevo estado, sellamos
  // la hora exacta - sin que el usuario tenga que pedirlo.
  useEffect(() => {
    setStamps((prev) =>
      prev[status]
        ? prev
        : {
            ...prev,
            [status]: new Date().toLocaleTimeString("es-PE", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
          }
    );
  }, [status]);

  const progressPercent = (currentIndex / (ORDER_STATUSES.length - 1)) * 100;

  return (
    <div className="tracking-screen">
      <div className="ticket">
        <div className="ticket-header">
          <span className="ticket-eyebrow">Pedido confirmado</span>
          <span className="ticket-id">#{receipt.id}</span>
        </div>
        <p className="ticket-desc">{receipt.description}</p>
        <div className="ticket-total">
          <span>Total</span>
          <span>S/ {receipt.total.toFixed(2)}</span>
        </div>
        <p className="ticket-payment-result">{receipt.paymentResult}</p>

        <div className="ticket-divider" />

        <div className="ticket-progress">
          <div className="ticket-progress-track">
            <div
              className="ticket-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="ticket-progress-steps">
            {ORDER_STATUSES.map((s, i) => (
              <div
                key={s}
                className={`ticket-step ${
                  i === currentIndex ? "current" : i < currentIndex ? "done" : ""
                }`}
              >
                <span className="ticket-step-dot" />
                <span className="ticket-step-label">{s}</span>
                <span className="ticket-step-time">{stamps[s] || "-"}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="ticket-live-copy">{STATUS_COPY[status]}</p>

        <div className="ticket-divider" />

        <div className="ticket-address">
          <span className="total-label">Entrega en</span>
          <p>
            {address.street}
            {address.district ? `, ${address.district}` : ""}
          </p>
          <p className="muted">{address.reference}</p>
        </div>
      </div>

      {status === "Entregado" && (
        <button className="btn-primary" onClick={onNewOrder}>
          Hacer otro pedido
        </button>
      )}
    </div>
  );
}
