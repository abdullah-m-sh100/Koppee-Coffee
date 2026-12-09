import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMiniBars3 } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import { FaCoffee } from "react-icons/fa";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/service", label: "Service" },
  { to: "/menu", label: "Menu" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // glass background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // mobile drawer: lock page scroll + close with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`Navbar${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="container bar">
        <Link to="/" className="logo" onClick={close} aria-label="KOPPEE — home">
          <FaCoffee aria-hidden="true" />
          <span>KOPPEE</span>
        </Link>

        <button
          type="button"
          className="bars"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-nav"
        >
          {open ? <IoClose /> : <HiMiniBars3 />}
        </button>

        <div className="scrim" onClick={close} aria-hidden="true"></div>

        <nav id="primary-nav" aria-label="Main">
          <ul>
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} onClick={close}>
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="cta">
              <Link to="/#reservation" className="btn btn-gold" onClick={close}>
                Book a Table
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
