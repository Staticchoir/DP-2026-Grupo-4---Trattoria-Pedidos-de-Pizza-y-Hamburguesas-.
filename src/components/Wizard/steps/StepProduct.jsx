import ProductTypeSelector from "../../ProductTypeSelector.jsx";
import CustomizationPanel from "../../CustomizationPanel.jsx";
import ProductPreviewCard from "../../ProductPreviewCard.jsx";

export default function StepProduct({
  type,
  onTypeChange,
  size,
  base,
  sauce,
  onSizeChange,
  onBaseChange,
  onSauceChange,
  product,
}) {
  return (
    <div className="step-grid">
      <div>
        <ProductTypeSelector type={type} onChange={onTypeChange} />
        <CustomizationPanel
          type={type}
          size={size}
          base={base}
          sauce={sauce}
          onSizeChange={onSizeChange}
          onBaseChange={onBaseChange}
          onSauceChange={onSauceChange}
        />
      </div>
      <ProductPreviewCard product={product} />
    </div>
  );
}
