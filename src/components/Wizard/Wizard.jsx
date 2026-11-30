import { useState } from "react";
import StepIndicator from "./StepIndicator.jsx";

/**
 * Motor del wizard: sabe en qué paso está, hacia dónde se mueve
 * (para animar el slide correcto) y delega la validación de
 * "¿puedo avanzar?" a cada paso mediante `canAdvance`.
 */
export default function Wizard({ steps, onExit, onFinish }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("forward");
  const [animKey, setAnimKey] = useState(0);

  const step = steps[index];
  const isFirst = index === 0;
  const isLast = index === steps.length - 1;

  const goNext = () => {
    if (step.canAdvance && !step.canAdvance()) return;
    if (isLast) {
      onFinish();
      return;
    }
    setDirection("forward");
    setAnimKey((k) => k + 1);
    setIndex((i) => i + 1);
  };

  const goBack = () => {
    if (isFirst) {
      onExit();
      return;
    }
    setDirection("backward");
    setAnimKey((k) => k + 1);
    setIndex((i) => i - 1);
  };

  return (
    <div className="wizard">
      <StepIndicator steps={steps} currentIndex={index} />

      <div className="wizard-stage">
        <div key={animKey} className={`wizard-panel slide-${direction}`}>
          <div className="panel-title">
            <h2>{step.title}</h2>
            <span className="panel-step">
              Paso {index + 1} de {steps.length}
            </span>
          </div>
          {step.render()}
          {step.error && <div className="error-box">{step.error}</div>}
        </div>
      </div>

      <div className="wizard-nav">
        <button className="btn-ghost" onClick={goBack}>
          {isFirst ? "Volver al inicio" : "Anterior"}
        </button>
        <button className="btn-primary" onClick={goNext}>
          {isLast ? "Confirmar pedido" : "Siguiente"}
        </button>
      </div>
    </div>
  );
}
