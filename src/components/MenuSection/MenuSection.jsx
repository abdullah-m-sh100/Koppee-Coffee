import { Menu_info } from "../../assets/info";
import Menu_Card from "../Menu_Card/Menu_Card";
import SectionTitle from "../SectionTitle/SectionTitle";
import Reveal from "../Reveal/Reveal";
import "./Menu.css";

const groups = [
  { id: "hot", title: "Hot Coffee" },
  { id: "cold", title: "Cold Coffee" },
];

export default function MenuSection() {
  return (
    <section className="Menu section">
      <div className="container">
        <SectionTitle kicker="Menu & Pricing" title="Competitive Pricing" />
        <div className="columns">
          {groups.map((g, i) => (
            <Reveal key={g.id} className="group" delay={i * 120}>
              <h3>{g.title}</h3>
              <div className="minuCoffee">
                {Menu_info.map((m) => (
                  <Menu_Card
                    key={m.id}
                    img={m.img}
                    name={m.name}
                    desorption={m.desorption}
                    price={m.price}
                  />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
