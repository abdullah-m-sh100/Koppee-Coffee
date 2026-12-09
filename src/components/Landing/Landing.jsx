import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Landing.css";
import bg1 from "../../assets/carousel-1.webp";
import bg1sm from "../../assets/carousel-1-sm.webp";
import bg2 from "../../assets/carousel-2.webp";
import bg2sm from "../../assets/carousel-2-sm.webp";

const slides = [
  { src: bg1, sm: bg1sm, alt: "A cup of black coffee surrounded by roasted beans" },
  { src: bg2, sm: bg2sm, alt: "A white mug of coffee on a dark wooden table" },
];

const INTERVAL = 6500;

export default function Landing() {
  const [active, setActive] = useState(0);
  // the second slide is only fetched after the first one is on screen
  const [firstLoaded, setFirstLoaded] = useState(false);

  useEffect(() => {
    if (!firstLoaded) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(id);
  }, [firstLoaded, active]);

  return (
    <section className="Landing" aria-label="Welcome to Koppee">
      <div className="slides" aria-hidden="true">
        {slides.map((s, i) =>
          i === 0 || firstLoaded ? (
            <picture key={i} className={`slide${i === active ? " is-active" : ""}`}>
              <source media="(max-width: 700px)" srcSet={s.sm} width="720" height="960" />
              <img
                src={s.src}
                alt=""
                width="1920"
                height="1080"
                decoding="async"
                fetchPriority={i === 0 ? "high" : "low"}
                onLoad={i === 0 ? () => setFirstLoaded(true) : undefined}
              />
            </picture>
          ) : null
        )}
      </div>

      <div className="container">
        <div className="text">
          <h2>We Have Been Serving</h2>
          <h1>COFFEE</h1>
          <h3>
            <span>Since 1950</span>
          </h3>
          <div className="actions">
            <Link to="/menu" className="btn btn-gold">
              Explore Menu
            </Link>
            <Link to="/#reservation" className="btn btn-ghost">
              Book a Table
            </Link>
          </div>
        </div>
      </div>

      <div className="dots" role="group" aria-label="Choose slide">
        {slides.map((s, i) => (
          <button
            key={i}
            type="button"
            className={i === active ? "is-active" : ""}
            onClick={() => setActive(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === active}
          ></button>
        ))}
      </div>
    </section>
  );
}
