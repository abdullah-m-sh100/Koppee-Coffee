import "./Testimonial.css";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";
import { Clients_info } from "../../assets/info";
import Client_Card from "../Client_Card/Client_Card";

export default function Testimonial() {
  return (
    <div className="Testimonial">
      <div className="title-section">
        <div className="line"></div>
        <h2 className="title">Testimonial</h2>
        <h3 className="detals">Our Clients Say</h3>
      </div>
      <div className="container">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          loop={true}
          modules={[Pagination]}
          className="mySwiper"
        >
          {Clients_info.map((client) => (
            <SwiperSlide>
              <Client_Card
                img={client.img}
                name={client.name}
                Profession={client.Profession}
                desorption={client.desorption}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
