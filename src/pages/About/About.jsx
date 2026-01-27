import AboutSection from "../../components/AboutSection/AboutSection";
import LandingSection from "../../components/landingSection/landingSection";
import "./About.css";

export default function About() {
  return (
    <div>
      <LandingSection name={"About Us"} />
      <AboutSection />
    </div>
  );
}
