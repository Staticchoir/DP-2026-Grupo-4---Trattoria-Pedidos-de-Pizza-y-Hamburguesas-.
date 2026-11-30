export default function ProductPreviewCard({ product }) {
  return (
    <div className="preview-card">
      <div className="preview-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="preview-body">
        <span className="total-label">Tu producto</span>
        <p className="preview-desc">{product.getDescription()}</p>
        <span className="preview-price">S/ {product.getPrice().toFixed(2)}</span>
      </div>
    </div>
  );
}
