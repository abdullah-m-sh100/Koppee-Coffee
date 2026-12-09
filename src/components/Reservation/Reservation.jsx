import { FaCheck } from "react-icons/fa";
import useFormSent from "../../hooks/useFormSent";
import Reveal from "../Reveal/Reveal";
import "./Reservation.css";

export default function Reservation() {
  const { sent, onSubmit } = useFormSent(6000);
  return (
    <section className="section" id="reservation">
      <Reveal className="container">
        <div className="Reservation">
          <div className="ad">
            <h2 className="big">30% OFF</h2>
            <p className="lead">For Online Reservation</p>
            <p>
              Lorem justo clita erat lorem labore ea, justo dolor lorem ipsum ut
              sed eos, ipsum et dolor kasd sit ea justo. Erat justo sed sed
              diam. Ea et erat ut sed diam sea
            </p>
            <ul>
              <li>
                <FaCheck aria-hidden="true" /> Lorem ipsum dolor sit amet
              </li>
              <li>
                <FaCheck aria-hidden="true" /> Lorem ipsum dolor sit amet
              </li>
              <li>
                <FaCheck aria-hidden="true" /> Lorem ipsum dolor sit amet
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit}>
            <h3>Book Your Table</h3>
            <div className="fields">
              <label className="wide">
                <span>Name</span>
                <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
              </label>
              <label className="wide">
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label>
                <span>Date</span>
                <input type="date" name="date" required />
              </label>
              <label>
                <span>Time</span>
                <input type="time" name="time" required />
              </label>
              <label className="wide">
                <span>Guests</span>
                <select name="guests" defaultValue="" required>
                  <option value="" disabled>
                    Select persons
                  </option>
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3 Persons</option>
                  <option value="4">4 Persons</option>
                </select>
              </label>
            </div>
            <button type="submit" className="btn btn-gold">
              Book Now
            </button>
            {sent && (
              <p className="form-note" role="status">
                Thank you! Your table request has been received.
              </p>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
}
