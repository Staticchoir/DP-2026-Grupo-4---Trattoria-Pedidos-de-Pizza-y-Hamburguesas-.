import ImageCarousel from "./ImageCarousel.jsx";
import { SHOWCASE_SLIDES } from "../../data/showcase.js";

export default function Landing({ onStart }) {
  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="landing-copy">
          <span className="landing-eyebrow">Delivery en Piura y Castilla</span>
          <h1>
            Pizza y hamburguesas,
            <br />
            <span className="accent">hechas a tu manera.</span>
          </h1>
          <p>
            Elegí tu base, tus ingredientes y tu forma de pago. Nosotros nos
            encargamos de que llegue caliente, a la dirección que nos
            indiques.
          </p>
          <div className="landing-actions">
            <button className="btn-primary" onClick={onStart}>
              Empezar pedido
            </button>
            <div className="landing-meta">
              <div>
                <strong>25–35 min</strong>
                <span>tiempo promedio</span>
              </div>
              <div>
                <strong>4.8 / 5</strong>
                <span>en pedidos de este mes</span>
              </div>
            </div>
          </div>
        </div>

        <ImageCarousel slides={SHOWCASE_SLIDES} />
      </section>

      <section className="landing-steps">
        <div className="landing-step">
          <span className="landing-step-index">#1</span>
          <h3>Arma tu producto</h3>
          <p>Pizza o hamburguesa, tamaño, masa o pan, y los ingredientes que quieras.</p>
        </div>
        <div className="landing-step">
          <span className="landing-step-index">#2</span>
          <h3>Dinos a dónde va</h3>
          <p>Guardamos tu dirección para que no la vuelvas a escribir.</p>
        </div>
        <div className="landing-step">
          <span className="landing-step-index">#3</span>
          <h3>Sigue el pedido en vivo</h3>
          <p>La cocina actualiza el estado sola, tú solo miras cómo avanza.</p>
        </div>
      </section>
    </div>
  );
}
