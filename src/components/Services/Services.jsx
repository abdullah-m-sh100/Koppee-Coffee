import { services_info } from "../../assets/info";
import Serv_Card from "../Serv_Card/Serv_Card";
import "./Services.css";
export default function Services() {
  return (
    <div className="Services">
      <div className="title-section">
        <div className="line"></div>
        <h2 className="title">Our Services</h2>
        <h3 className="detals">Fresh & Organic Beans</h3>
      </div>
      <div className="container">
        {services_info.map((service) => (
          <Serv_Card
            key={service.id}
            img={service.img}
            name={service.name}
            desorption={service.desorption}
            icon={service.icon}
          />
        ))}
      </div>
    </div>
  );
}
