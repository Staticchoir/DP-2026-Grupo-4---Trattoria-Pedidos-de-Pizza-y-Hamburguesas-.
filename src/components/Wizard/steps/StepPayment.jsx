import PaymentMethods from "../../PaymentMethods.jsx";
import ProductPreviewCard from "../../ProductPreviewCard.jsx";

export default function StepPayment({ methods, selectedId, onSelect, product }) {
  return (
    <div className="step-grid">
      <PaymentMethods methods={methods} selectedId={selectedId} onSelect={onSelect} />
      <ProductPreviewCard product={product} />
    </div>
  );
}
