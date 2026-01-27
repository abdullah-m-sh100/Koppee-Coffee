import { Route, Routes } from "react-router-dom";
import "./App.css";
import ScrollToTopButton from "./components/ScrollToTopButton/ScrollToTopButton";
import Home from "./pages/Home/Home";
import Service from "./pages/Service/Service";
import Contact from "./pages/Contact/Contact";
import About from "./pages/About/About";
import Menu from "./pages/Menu/Menu";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/navbar/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTopButton />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/menu" element={<Menu />} />
        {/* <Route path="/pages" element= {<Pages />}/> */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
