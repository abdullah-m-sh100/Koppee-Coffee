import { IoLocationSharp, IoMail } from "react-icons/io5";
import { FaPhone } from "react-icons/fa";
import SectionTitle from "../SectionTitle/SectionTitle";
import Reveal from "../Reveal/Reveal";
import "./ContactSection.css";

const items = [
  {
    icon: <IoLocationSharp />,
    label: "Visit Us",
    text: "123 Street, New York, USA",
    href: "https://www.google.com/maps/search/?api=1&query=123+Street+New+York+USA",
  },
  {
    icon: <FaPhone />,
    label: "Call Us",
    text: "+012 345 67890",
    href: "tel:+01234567890",
  },
  {
    icon: <IoMail />,
    label: "Email Us",
    text: "koppee@gmail.com",
    href: "mailto:koppee@gmail.com",
  },
];

export default function ContactSection() {
  return (
    <section className="ContactSection section">
      <div className="container">
        <SectionTitle kicker="Contact" title="Send Message To Contact" />
        <div className="row">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 100}>
              <a
                className="col"
                href={it.href}
                {...(it.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className="icon" aria-hidden="true">
                  {it.icon}
                </span>
                <span className="label">{it.label}</span>
                <p>{it.text}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
