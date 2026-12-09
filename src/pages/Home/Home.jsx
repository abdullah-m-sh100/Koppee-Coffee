import Landing from "../../components/Landing/Landing";
import AboutSection from "../../components/AboutSection/AboutSection";
import Services from "../../components/Services/Services";
import Offer from "../../components/Offer/Offer";
import MenuSection from "../../components/MenuSection/MenuSection";
import Reservation from "../../components/Reservation/Reservation";
import Testimonial from "../../components/Testimonial/Testimonial";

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
    </div>
  );
}
