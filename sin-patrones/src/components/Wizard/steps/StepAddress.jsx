const DISTRICTS = [
  "Piura",
  "Castilla"
];

export default function StepAddress({ address, onChange }) {
  const set = (field) => (e) => onChange({ ...address, [field]: e.target.value });

  return (
    <div className="step-grid address-grid">
      <div className="field-grid two-col">
        <div className="field">
          <label>Dirección</label>
          <input
            type="text"
            value={address.street}
            onChange={set("street")}
            placeholder="Av. Larco 345, dpto. 502"
          />
        </div>
        <div className="field">
          <label>Distrito</label>
          <select value={address.district} onChange={set("district")}>
            <option value="">Selecciona un distrito</option>
            {DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Referencia</label>
          <input
            type="text"
            value={address.reference}
            onChange={set("reference")}
            placeholder="Frente al parque, edificio azul"
          />
        </div>
        <div className="field">
          <label>Celular de contacto</label>
          <input
            type="tel"
            value={address.phone}
            onChange={set("phone")}
            placeholder="987 654 321"
          />
        </div>
      </div>

      <div className="address-note">
        <span className="total-label">¿Por qué lo pedimos?</span>
        <p>
          Usamos esta dirección para asignar el pedido al repartidor más
          cercano, tus datos no se comparten. 
        </p>
      </div>
    </div>
  );
}
