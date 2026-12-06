const OPTIONS = [
  {
    type: "pizza",
    name: "Pizza",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80",
  },
  {
    type: "burger",
    name: "Hamburguesa",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=400&q=80",
  },
];

export default function ProductTypeSelector({ type, onChange }) {
  return (
    <div className="type-toggle">
      {OPTIONS.map((opt) => (
        <button
          key={opt.type}
          className={`type-card ${type === opt.type ? "active" : ""}`}
          onClick={() => onChange(opt.type)}
        >
          <span className="type-card-image">
            <img src={opt.image} alt={opt.name} />
          </span>
          <span className="type-card-body">
            <span className="name">{opt.name}</span>
            <span className="price">Desde S/ {opt.price.toFixed(2)}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
