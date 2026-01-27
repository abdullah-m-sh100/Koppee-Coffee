import "./About.css";
import img_1 from "../../assets/about.png";

import { FaCheck } from "react-icons/fa";

export default function AboutSection() {
  return (
    <div className="About">
      <div className="title-section">
        <div className="line"></div>
        <h2 className="title">About Us</h2>
        <h3 className="detals">Serving Since 1950</h3>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-1">
            <h1>Our Story</h1>
            <h3>
              Eos kasd eos dolor vero vero, lorem stet diam rebum. Ipsum amet
              sed vero dolor sea
            </h3>
            <p>
              Takimata sed vero vero no sit sed, justo clita duo no duo amet et,
              nonumy kasd sed dolor eos diam lorem eirmod. Amet sit amet amet
              no. Est nonumy sed labore eirmod sit magna. Erat at est justo sit
              ut. Labor diam sed ipsum et eirmod
            </p>
            <button>Learn More</button>
          </div>
          <div className="col-2">
            <img src={img_1} alt="" />
          </div>
          <div className="col-3">
            <h1>Our Vision</h1>
            <p>
              Invidunt lorem justo sanctus clita. Erat lorem labore ea, justo
              dolor lorem ipsum ut sed eos, ipsum et dolor kasd sit ea justo.
              Erat justo sed sed diam. Ea et erat ut sed diam sea ipsum est
              dolor
            </p>
            <ul>
              <li><FaCheck/> Lorem ipsum dolor sit amet</li>
              <li><FaCheck/> Lorem ipsum dolor sit amet</li>
              <li><FaCheck/> Lorem ipsum dolor sit amet</li>
            </ul>
            <button>Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}
