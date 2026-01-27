import "./Offer.css";

export default function Offer() {
  return (
    <div className="Offer">
     
      <div className="color-overflow"></div>
      <div className="text">
        <h1>50% OFF</h1>
        <h2>Sunday Special Offer</h2>
        <p>Only for Sunday from 1st Jan to 30th Jan 2045</p>
        <form>
          <input type="email" placeholder="Your Email" />
          <button>Sign Up</button>
        </form>
      </div>
    </div>
  );
}
