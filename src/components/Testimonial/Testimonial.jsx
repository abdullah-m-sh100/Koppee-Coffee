import { useCallback, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Clients_info } from "../../assets/info";
import Client_Card from "../Client_Card/Client_Card";
import SectionTitle from "../SectionTitle/SectionTitle";
import Reveal from "../Reveal/Reveal";
import "./Testimonial.css";

// Lightweight scroll-snap carousel (no slider library needed).
export default function Testimonial() {
  const trackRef = useRef(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  const measure = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const count = max > 4 ? Math.ceil(t.scrollWidth / t.clientWidth - 0.05) : 1;
    setPages(Math.max(1, count));
    setPage(max > 4 && count > 1 ? Math.round((t.scrollLeft / max) * (count - 1)) : 0);
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    measure();
    return () => {
      cancelAnimationFrame(raf);
      t.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [measure]);

  const goTo = (i) => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const clamped = Math.min(Math.max(i, 0), pages - 1);
    t.scrollTo({ left: pages > 1 ? (clamped / (pages - 1)) * max : 0, behavior: "smooth" });
  };

  return (
    <section className="Testimonial section">
      <div className="container">
        <SectionTitle kicker="Testimonial" title="Our Clients Say" />
        <Reveal>
          <div
            className="track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label="Customer testimonials"
          >
            {Clients_info.map((client) => (
              <Client_Card
                key={client.id}
                img={client.img}
                name={client.name}
                Profession={client.Profession}
                desorption={client.desorption}
              />
            ))}
          </div>

          {pages > 1 && (
            <div className="controls">
              <button
                type="button"
                className="arrow"
                onClick={() => goTo(page - 1)}
                disabled={page === 0}
                aria-label="Previous testimonials"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
              <div className="pager">
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={i === page ? "is-active" : ""}
                    onClick={() => goTo(i)}
                    aria-label={`Go to page ${i + 1}`}
                    aria-current={i === page}
                  ></button>
                ))}
              </div>
              <button
                type="button"
                className="arrow"
                onClick={() => goTo(page + 1)}
                disabled={page === pages - 1}
                aria-label="Next testimonials"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
