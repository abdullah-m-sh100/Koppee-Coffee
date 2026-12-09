import { FaQuoteLeft } from "react-icons/fa";
import "./Client_Card.css";

export default function Client_Card(prop) {
  return (
    <figure className="Client_Card">
      <FaQuoteLeft className="quote" aria-hidden="true" />
      <blockquote>{prop.desorption}</blockquote>
      <figcaption className="Client-row">
        <img src={prop.img} alt="" width="100" height="100" loading="lazy" decoding="async" />
        <div className="Client-title">
          <strong>{prop.name}</strong>
          <span>{prop.Profession}</span>
        </div>
      </figcaption>
    </figure>
  );
}
