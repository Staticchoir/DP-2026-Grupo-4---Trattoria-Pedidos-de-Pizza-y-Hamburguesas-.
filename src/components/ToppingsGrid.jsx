import { TOPPINGS_BY_TYPE } from "../patterns/structural/ToppingDecorator.js";

export default function ToppingsGrid({ type, selected, onToggle }) {
  const catalog = TOPPINGS_BY_TYPE[type] ?? {};

  return (
    <div className="toppings-grid">
      {Object.entries(catalog).map(([name, price]) => {
        const isSelected = selected.includes(name);
        return (
          <button
            key={name}
            className={`topping-chip ${isSelected ? "selected" : ""}`}
            onClick={() => onToggle(name)}
          >
            <span className="t-name">{name}</span>
            <span className="t-price">+S/ {price.toFixed(2)}</span>
          </button>
        );
      })}
    </div>
  );
}
