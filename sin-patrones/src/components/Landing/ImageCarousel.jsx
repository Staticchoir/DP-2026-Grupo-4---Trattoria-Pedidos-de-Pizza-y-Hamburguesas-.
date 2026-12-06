import { useCallback, useEffect, useRef, useState } from "react";

export default function ImageCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  const goTo = useCallback(
    (next) => {
      setIndex(((next % slides.length) + slides.length) % slides.length);
    },
    [slides.length]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timerRef.current);
  }, [slides.length]);

  const pause = () => window.clearInterval(timerRef.current);
  const resume = () => {
    pause();
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
  };

  return (
    <div
      className="carousel"
      onMouseEnter={pause}
      onMouseLeave={resume}
      role="region"
      aria-label="Galería de platos"
    >
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide) => (
          <div className="carousel-slide" key={slide.id}>
            <img src={slide.image} alt={slide.category} loading="lazy" />
            <div className="carousel-caption">
              <span className="carousel-eyebrow">{slide.category}</span>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-arrow prev" onClick={prev} aria-label="Anterior">
        ‹
      </button>
      <button className="carousel-arrow next" onClick={next} aria-label="Siguiente">
        ›
      </button>

      <div className="carousel-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            className={`carousel-dot ${i === index ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Ir a la imagen ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
