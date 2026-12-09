import "./Menu_Card.css";

export default function Menu_Card(prop) {
  return (
    <article className="Menu_Card">
      <img
        className="thumb"
        src={prop.img}
        alt=""
        width="200"
        height="200"
        loading="lazy"
        decoding="async"
      />
      <div className="texts">
        <div className="head">
          <h4>{prop.name}</h4>
          <span className="dots" aria-hidden="true"></span>
          <span className="price">{prop.price}</span>
        </div>
        <p>{prop.desorption}</p>
      </div>
    </article>
  );
}
