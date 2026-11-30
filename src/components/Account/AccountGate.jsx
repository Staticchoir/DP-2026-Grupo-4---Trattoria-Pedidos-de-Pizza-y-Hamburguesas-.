import { useState } from "react";
import { accountsStorage } from "../../utils/storage.js";

export default function AccountGate({ onAuthenticated, onBack, initialMode = "login" }) {
  const [mode, setMode] = useState(
    initialMode === "login" && accountsStorage.all().length === 0 ? "register" : initialMode
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loginPhone, setLoginPhone] = useState("");
  const [error, setError] = useState(null);

  const switchMode = (next) => {
    setMode(next);
    setError(null);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const found = accountsStorage.findByPhone(loginPhone.trim());
    if (!found) {
      setError("No encontramos una cuenta con ese celular. Puedes crear una nueva.");
      return;
    }
    setError(null);
    onAuthenticated(found);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Completa al menos tu nombre y celular.");
      return;
    }
    if (accountsStorage.findByPhone(phone.trim())) {
      setError("Ya existe una cuenta con ese celular. Inicia sesión en su lugar.");
      return;
    }
    const account = { name: name.trim(), email: email.trim(), phone: phone.trim() };
    accountsStorage.save(account);
    setError(null);
    onAuthenticated(account);
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => switchMode("login")}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => switchMode("register")}
          >
            Crear cuenta
          </button>
        </div>

        {mode === "login" ? (
          <>
            <span className="panel-step">Bienvenido de nuevo</span>
            <h2>Inicia sesión</h2>
            <p className="auth-lead">
              Ingresa el celular con el que te registraste para recuperar tu
              dirección y tus datos.
            </p>
            <form onSubmit={handleLogin} className="auth-form">
              <div className="field">
                <label>Celular</label>
                <input
                  type="tel"
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  placeholder="987 654 321"
                  autoFocus
                />
              </div>

              {error && <div className="error-box">{error}</div>}

              <div className="auth-actions">
                <button type="button" className="btn-ghost" onClick={onBack}>
                  Volver
                </button>
                <button type="submit" className="btn-primary">
                  Entrar
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <span className="panel-step">Antes de pedir</span>
            <h2>Crea tu cuenta</h2>
            <p className="auth-lead">
              La usamos para guardar tu dirección y mostrarte el seguimiento de
              tus pedidos. Se guarda solo en este navegador.
            </p>
            <form onSubmit={handleRegister} className="auth-form">
              <div className="field">
                <label>Nombre completo</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ana Torres"
                  autoFocus
                />
              </div>
              <div className="field">
                <label>Celular</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="987 654 321"
                />
              </div>
              <div className="field">
                <label>Correo (opcional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ana@correo.com"
                />
              </div>

              {error && <div className="error-box">{error}</div>}

              <div className="auth-actions">
                <button type="button" className="btn-ghost" onClick={onBack}>
                  Volver
                </button>
                <button type="submit" className="btn-primary">
                  Crear cuenta
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
