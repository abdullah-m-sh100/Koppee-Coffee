import "./Footer.css";

import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";

import { IoLocationSharp } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";

export default function Footer() {
  return (
    <div className="Footer">
      <div className="sections">
        <div className="footer-section coll-1">
          <h3>Get in Touch</h3>
          <p>
            <IoLocationSharp /> 123 Street, New York, USA
          </p>
          <p>
            <FaPhone /> +012 345 67890
          </p>
          <p>
            <IoMail /> koppee@example.com
          </p>
        </div>
        <div className="footer-section coll-2">
          <h3>Follow Us</h3>
          <p>Amet elit vero magna sed ipsum sit kasd sea elit lorem rebum</p>
          <div className="social-icons">
            <a href="">
              <FaXTwitter />
            </a>
            <a href="">
              <FaFacebookF />
            </a>
            <a href="">
              <FaLinkedinIn />
            </a>
            <a href="">
              <FaInstagram />
            </a>
          </div>
        </div>
        <div className="footer-section coll-3">
          <h3>Open Hours</h3>
          <p>Monday - Friday</p>
          <p>8.00 AM - 8.00 PM</p>
          <p>Saturday - Sunday</p>
          <p>2.00 PM - 8.00 PM</p>
        </div>
        <div className="footer-section coll-4">
          <h3>Newsletter</h3>
          <p>Amet elit vero magna sed ipsum sit kasd sea elit lorem rebum</p>
          <form>
            <input type="email" placeholder="Your Email" />
            <button type="submit">Sign Up</button>
          </form>
        </div>
      </div>
      <hr />
      <div className="copyright">
        <p>
          Copyright &copy; <span>Abdullah</span> All Rights Reserved.
        </p>
      </div>
    </div>
  );
}
