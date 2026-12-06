export default function Header({ account, onGoHome, onLogout, onLoginClick }) {
  return (
    <header className="site-header">
      <button className="brand" onClick={onGoHome} aria-label="Ir al inicio">
        <span className="brand-mark">T</span>
        <span className="brand-copy">
          <span className="brand-name">Trattoria</span>
          <span className="brand-tag">Pizzas y Hamburguesas</span>
        </span>
      </button>

      {account ? (
        <div className="account-pill">
          <span className="account-avatar">{account.name.charAt(0).toUpperCase()}</span>
          <span className="account-name">{account.name.split(" ")[0]}</span>
          <button className="account-logout" onClick={onLogout}>
            Salir
          </button>
        </div>
      ) : (
        <button className="account-pill guest" onClick={onLoginClick}>
          <span className="account-avatar guest">＋</span>
          <span className="account-name">Iniciar sesión</span>
        </button>
      )}
    </header>
  );
}
