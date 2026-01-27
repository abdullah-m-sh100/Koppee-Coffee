import { Link } from "react-router-dom";
import "./landingSection.css";

export default function LandingSection({ name }) {
  return (
    <div className="landingSection">
      <div className="texts">
        <h1>{name}</h1>
        <div className="row">
          <Link to="/">
            <p className="linkToHome">Home</p>
          </Link>
          /<p>{name}</p>
        </div>
      </div>
    </div>
  );
}
