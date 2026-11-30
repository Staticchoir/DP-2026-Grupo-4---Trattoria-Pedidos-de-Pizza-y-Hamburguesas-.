export default function StepIndicator({ steps, currentIndex }) {
  return (
    <div className="step-indicator">
      {steps.map((step, i) => (
        <div
          key={step.key}
          className={`step-indicator-item ${
            i === currentIndex ? "current" : i < currentIndex ? "done" : ""
          }`}
        >
          <span className="step-indicator-dot">
            {i < currentIndex ? "✓" : i + 1}
          </span>
          <span className="step-indicator-label">{step.label}</span>
          {i < steps.length - 1 && <span className="step-indicator-line" />}
        </div>
      ))}
    </div>
  );
}
