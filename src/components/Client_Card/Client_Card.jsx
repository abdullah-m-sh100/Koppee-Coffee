import "./Client_Card.css";

export default function Client_Card(prop) {
  return (
    <div className="Client_Card">
      <div className="Client-row">
        <img src={prop.img} alt="" />
        <div className="Client-title">
          <h2>{prop.name}</h2>
          <h3>{prop.Profession}</h3>
        </div>
      </div>
        <p>{prop.desorption}</p>
    </div>
  );
}
