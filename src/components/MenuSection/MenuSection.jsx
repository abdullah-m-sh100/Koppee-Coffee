import { Menu_info } from "../../assets/info";
import Menu_Card from "../Menu_Card/Menu_Card";
import "./Menu.css";

export default function MenuSection() {
  return (
    <div className="Menu">
      <div className="title-section">
        <div className="line"></div>
        <h2 className="title">Menu & Pricing</h2>
        <h3 className="detals">Competitive Pricing</h3>
      </div>
      <div className="container">
        <div className="hotCoffee">
          <h1>Hot Coffee</h1>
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
        </div>
        <div className="coldCoffee">
          <h1>Cold Coffee</h1>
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
        </div>
       
      </div>
    </div>
  );
}
