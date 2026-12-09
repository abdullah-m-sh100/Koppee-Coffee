import useFormSent from "../../hooks/useFormSent";
import Reveal from "../Reveal/Reveal";
import "./Offer.css";

export default function Offer() {
  const { sent, onSubmit } = useFormSent();
  return (
    <section className="Offer">
      <Reveal className="container text">
        <h2 className="big">50% OFF</h2>
        <p className="lead">Sunday Special Offer</p>
        <p className="date">Only for Sunday from 1st Jan to 30th Jan 2045</p>
        <form className="pill-form" onSubmit={onSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            aria-label="Your email"
            autoComplete="email"
            required
          />
          <button type="submit" className="btn btn-gold">
            Sign Up
          </button>
        </form>
        {sent && (
          <p className="form-note" role="status">
            Thank you! We&rsquo;ll send your offer soon.
          </p>
        )}
      </Reveal>
    </section>
  );
}
