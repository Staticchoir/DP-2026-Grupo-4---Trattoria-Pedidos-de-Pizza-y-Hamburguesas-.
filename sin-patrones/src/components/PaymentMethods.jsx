export default function PaymentMethods({ methods, selectedId, onSelect }) {
  return (
    <div className="payment-list">
      {methods.map((method) => (
        <button
          key={method.id}
          className={`payment-option ${
            selectedId === method.id ? "selected" : ""
          }`}
          onClick={() => onSelect(method.id)}
        >
          <span className="radio" />
          {method.label}
        </button>
      ))}
    </div>
  );
}
