import "./Serv_Card.css";

export default function Serv_Card(prop) {
  return (
    <div className="Serv_Card">
      <div className="image">
        <img src={prop.img} alt="" />
      </div>
      <div className="textInfo">
        <h2 className="name">
          <span>{prop.icon}</span>
          {prop.name}
        </h2>
        <p>{prop.desorption}</p>
      </div>
    </div>
  );
}
