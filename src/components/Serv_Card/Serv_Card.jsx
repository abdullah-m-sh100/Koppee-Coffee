import "./Serv_Card.css";

export default function Serv_Card(prop) {
  return (
    <article className="Serv_Card">
      <div className="image">
        <div className="photo">
          <img src={prop.img} alt="" width="400" height="400" loading="lazy" decoding="async" />
        </div>
        <span className="icon" aria-hidden="true">
          {prop.icon}
        </span>
      </div>
      <div className="textInfo">
        <h3 className="name">{prop.name}</h3>
        <p>{prop.desorption}</p>
      </div>
    </article>
  );
}
