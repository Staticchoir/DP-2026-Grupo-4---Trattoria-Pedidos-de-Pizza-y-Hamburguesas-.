export default function StepReview({ product, address, paymentLabel, account }) {
  return (
    <div className="review-grid">
      <div className="review-card">
        <span className="total-label">Producto</span>
        <p className="review-desc">{product.getDescription()}</p>
        <span className="total-label">Total</span>
        <span className="total-price">S/ {product.getPrice().toFixed(2)}</span>
      </div>

      <div className="review-card">
        <span className="total-label">Entrega</span>
        <p className="review-desc">
          {account.name} · {address.phone || account.phone}
          <br />
          {address.street || "-"}
          {address.district ? `, ${address.district}` : ""}
          <br />
          {address.reference}
        </p>
      </div>

      <div className="review-card">
        <span className="total-label">Pago</span>
        <p className="review-desc">{paymentLabel}</p>
      </div>
    </div>
  );
}
