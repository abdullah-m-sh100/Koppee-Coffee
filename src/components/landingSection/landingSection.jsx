import { Link } from "react-router-dom";
import "./landingSection.css";

export default function LandingSection({ name }) {
  return (
    <section className="landingSection">
      <div className="container texts">
        <h1>{name}</h1>
        <nav className="row" aria-label="Breadcrumb">
          <Link to="/" className="linkToHome">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{name}</span>
        </nav>
      </div>
    </section>
  );
}
