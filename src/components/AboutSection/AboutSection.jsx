import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import img_1 from "../../assets/about.webp";
import SectionTitle from "../SectionTitle/SectionTitle";
import Reveal from "../Reveal/Reveal";
import "./About.css";

export default function AboutSection() {
  return (
    <section className="About section">
      <div className="container">
        <SectionTitle kicker="About Us" title="Serving Since 1950" />

        <div className="row">
          <Reveal className="col-2">
            <div className="frame">
              <img
                src={img_1}
                alt="Coffee splashing out of a white cup"
                width="600"
                height="600"
                loading="lazy"
                decoding="async"
              />
              <div className="badge">
                <strong>1950</strong>
                <span>Since</span>
              </div>
            </div>
          </Reveal>

          <div className="content">
            <Reveal className="col-1" delay={100}>
              <h3>Our Story</h3>
              <h4>
                Eos kasd eos dolor vero vero, lorem stet diam rebum. Ipsum amet
                sed vero dolor sea
              </h4>
              <p>
                Takimata sed vero vero no sit sed, justo clita duo no duo amet
                et, nonumy kasd sed dolor eos diam lorem eirmod. Amet sit amet
                amet no. Est nonumy sed labore eirmod sit magna. Erat at est
                justo sit ut. Labor diam sed ipsum et eirmod
              </p>
              <Link to="/about" className="btn btn-dark">
                Learn More
              </Link>
            </Reveal>

            <Reveal className="col-3" delay={200}>
              <h3>Our Vision</h3>
              <p>
                Invidunt lorem justo sanctus clita. Erat lorem labore ea, justo
                dolor lorem ipsum ut sed eos, ipsum et dolor kasd sit ea justo.
                Erat justo sed sed diam. Ea et erat ut sed diam sea ipsum est
                dolor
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
              <Link to="/service" className="btn btn-gold">
                Learn More
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
