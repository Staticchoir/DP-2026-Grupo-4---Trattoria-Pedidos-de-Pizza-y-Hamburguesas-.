export default function CustomizationPanel({
  type,
  size,
  base,
  sauce,
  onSizeChange,
  onBaseChange,
  onSauceChange,
}) {
  return (
    <div className="field-grid">
      <div className="field">
        <label>Tamaño</label>
        <select value={size} onChange={(e) => onSizeChange(e.target.value)}>
          <option>Pequeño</option>
          <option>Mediano</option>
          <option>Grande</option>
        </select>
      </div>
      <div className="field">
        <label>{type === "pizza" ? "Masa" : "Pan"}</label>
        <select value={base} onChange={(e) => onBaseChange(e.target.value)}>
          <option>Clásica</option>
          <option>Integral</option>
          <option>Sin gluten</option>
        </select>
      </div>
      <div className="field">
        <label>Salsa</label>
        <select value={sauce} onChange={(e) => onSauceChange(e.target.value)}>
          <option>Ninguna</option>
          <option>BBQ</option>
          <option>Picante</option>
          <option>Ajo</option>
        </select>
      </div>
    </div>
  );
}
