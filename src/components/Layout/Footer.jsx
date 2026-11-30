export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="brand-mark">T</span>
          <div>
            <div className="brand-name">Trattoria</div>
            <p>
              Pizza artesanal y hamburguesas de la casa, hechas al momento y
              entregadas en tu puerta.
            </p>
          </div>
        </div>

        <div className="footer-col">
          <h3>Horario</h3>
          <p>Lunes a jueves · 12:00 – 23:00</p>
          <p>Viernes a sábado · 12:00 – 01:00</p>
        </div>

        <div className="footer-col">
          <h3>Contacto</h3>
          <p>+51 987 654 321</p>
          <p>hola@trattoria.pe</p>
          <p>Av. Nose... 123, Piura</p>
        </div>

        <div className="footer-col">
          <h3>Trattoria Rosso</h3>
          <p>Cómo llegar</p>
          <p>Trabaja con nosotros</p>
          <p>Términos y privacidad</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Trattoria. Todos los derechos reservados.</span>
        <span>Proyecto Final - Patrones de diseño.</span>
      </div>
    </footer>
  );
}
