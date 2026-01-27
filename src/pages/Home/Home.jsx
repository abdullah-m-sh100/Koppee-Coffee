import Navbar from "../../components/navbar/Navbar";
import Landing from "../../components/Landing/Landing";
import Services from "../../components/Services/Services";
import Offer from "../../components/Offer/Offer";
import Menu from "../../components/MenuSection/MenuSection";
import Reservation from "../../components/Reservation/Reservation";
import Testimonial from "../../components/Testimonial/Testimonial";
import Footer from "../../components/Footer/Footer";
import AboutSection from "../../components/AboutSection/AboutSection";
import MenuSection from "../../components/MenuSection/MenuSection";

export default function Home() {
  return (
    <div className="Home">
      <Landing />
      <AboutSection />
      <Services />
      <Offer />
      <MenuSection />
      <Reservation />
      <Testimonial />
      <section></section>
    </div>
  );
}
