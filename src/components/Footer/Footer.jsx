import { Link } from "react-router-dom";
import { FaCoffee, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaLinkedinIn, FaPhone, FaXTwitter } from "react-icons/fa6";
import { IoLocationSharp, IoMail } from "react-icons/io5";
import useFormSent from "../../hooks/useFormSent";
import "./Footer.css";

const socials = [
  { label: "X (Twitter)", icon: <FaXTwitter /> },
  { label: "Facebook", icon: <FaFacebookF /> },
  { label: "LinkedIn", icon: <FaLinkedinIn /> },
  { label: "Instagram", icon: <FaInstagram /> },
];

export default function Footer() {
  const { sent, onSubmit } = useFormSent();
  return (
    <footer className="Footer">
      <div className="container sections">
        <div className="footer-section coll-1">
          <Link to="/" className="brand" aria-label="KOPPEE — home">
            <FaCoffee aria-hidden="true" /> KOPPEE
          </Link>
          <h3>Get in Touch</h3>
          <p>
            <IoLocationSharp aria-hidden="true" /> 123 Street, New York, USA
          </p>
          <p>
            <FaPhone aria-hidden="true" />
            <a href="tel:+01234567890">+012 345 67890</a>
          </p>
          <p>
            <IoMail aria-hidden="true" />
            <a href="mailto:koppee@example.com">koppee@example.com</a>
          </p>
        </div>

        <div className="footer-section coll-2">
          <h3>Follow Us</h3>
          <p>Amet elit vero magna sed ipsum sit kasd sea elit lorem rebum</p>
          <div className="social-icons">
            {socials.map((s) => (
              <a key={s.label} href="#" aria-label={s.label} onClick={(e) => e.preventDefault()}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-section coll-3">
          <h3>Open Hours</h3>
          <dl>
            <div>
              <dt>Monday - Friday</dt>
              <dd>8.00 AM - 8.00 PM</dd>
            </div>
            <div>
              <dt>Saturday - Sunday</dt>
              <dd>2.00 PM - 8.00 PM</dd>
            </div>
          </dl>
        </div>

        <div className="footer-section coll-4">
          <h3>Newsletter</h3>
          <p>Amet elit vero magna sed ipsum sit kasd sea elit lorem rebum</p>
          <form className="pill-form" onSubmit={onSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              aria-label="Your email"
              autoComplete="email"
              required
            />
            <button type="submit" className="btn btn-gold">
              Sign Up
            </button>
          </form>
          {sent && (
            <p className="form-note" role="status">
              Thank you for subscribing!
            </p>
          )}
        </div>
      </div>

      <div className="copyright">
        <div className="container">
          <p>
            Copyright &copy; {new Date().getFullYear()} <span>Abdullah</span> All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
