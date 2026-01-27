import { FaCheck } from "react-icons/fa";
import "./Reservation.css";

export default function Reservation() {
  return (
    <div className="container">
      <div className="Reservation">
        <div className="ad">
          <h1>30% OFF</h1>
          <h2>For Online Reservation</h2>
          <p>
            Lorem justo clita erat lorem labore ea, justo dolor lorem ipsum ut
            sed eos, ipsum et dolor kasd sit ea justo. Erat justo sed sed diam.
            Ea et erat ut sed diam sea
          </p>
          <ul>
            <li>
              <FaCheck /> Lorem ipsum dolor sit amet
            </li>
            <li>
              <FaCheck /> Lorem ipsum dolor sit amet
            </li>
            <li>
              <FaCheck /> Lorem ipsum dolor sit amet
            </li>
          </ul>
        </div>
        <form action="">
          <h2>Book Your Table</h2>
          <input type="text" placeholder="name" />
          <input type="email" placeholder="Email" />
          <input type="date" placeholder="Date" />
          <input type="time" placeholder="Time" />
          <select name="" id="">
            <option value="Person">Person</option>
            <option value="1">Person 1</option>
            <option value="2">Person 2</option>
            <option value="3">Person 3</option>
            <option value="4">Person 4</option>
          </select>
          <button>Book Now</button>
        </form>
      </div>
    </div>
  );
}
