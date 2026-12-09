import { services_info } from "../../assets/info";
import Serv_Card from "../Serv_Card/Serv_Card";
import SectionTitle from "../SectionTitle/SectionTitle";
import Reveal from "../Reveal/Reveal";
import "./Services.css";

export default function Services() {
  return (
    <section className="Services section">
      <div className="container">
        <SectionTitle kicker="Our Services" title="Fresh & Organic Beans" />
        <div className="grid">
          {services_info.map((service, i) => (
            <Reveal key={service.id} delay={i * 90}>
              <Serv_Card
                img={service.img}
                name={service.name}
                desorption={service.desorption}
                icon={service.icon}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
