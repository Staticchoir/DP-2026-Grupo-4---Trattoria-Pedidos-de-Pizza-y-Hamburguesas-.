import ToppingsGrid from "../../ToppingsGrid.jsx";
import ProductPreviewCard from "../../ProductPreviewCard.jsx";

export default function StepToppings({ type, toppings, onToggle, product }) {
  return (
    <div className="step-grid">
      <ToppingsGrid type={type} selected={toppings} onToggle={onToggle} />
      <ProductPreviewCard product={product} />
    </div>
  );
}
