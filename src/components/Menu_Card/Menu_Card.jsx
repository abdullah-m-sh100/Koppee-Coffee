import "./Menu_Card.css";

export default function Menu_Card(prop) {
  return (
    <div className="Menu_Card">
      <div className="image">
        <img src={prop.img} alt="" />
        <div className="price">{prop.price}</div>
      </div>
      <div className="texts">
        <h2>{prop.name}</h2>
        <p>{prop.desorption}</p>
      </div>
    </div>
  );
}
