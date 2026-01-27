import { IoLocationSharp, IoMail } from "react-icons/io5";
import "./ContactSection.css";
import { FaPhone } from "react-icons/fa";

export default function ContactSection() {
  return (
    <div className="ContactSection">
      <div className="title-section">
        <div className="line"></div>
        <h2 className="title">Contact</h2>
        <h3 className="detals">Send Massige To Contact</h3>
      </div>
      <div className="row">
        <div className="col">
          <IoLocationSharp /> <p>123 Street, New York, USA</p>
        </div>
        <hr />
        <div className="col">
          <FaPhone /> <p>+012 345 67890</p>
        </div>
        <hr />
        <div className="col">
          <IoMail />
          <p> koppee@gmail.com</p>
        </div>
      </div>
    </div>
  );
}
