import "./Landing.css";
import bg_1 from "../../assets/carousel-1.jpg";
import bg_2 from "../../assets/carousel-2.jpg";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";

export default function Landing() {
  return (
    <div className="Landing">
      <Swiper loop={true} navigation={true} modules={[Navigation]} className="mySwiper">
        <SwiperSlide>
          {" "}
          <img src={bg_1} alt="" />
          <div className="color-overflow"></div>
          <div className="text">
            <h2>We Have Been Serving</h2>
            <h1>COFFEE</h1>
            <h3>* SINCE 1950 *</h3>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <img src={bg_2} alt="" />
          <div className="color-overflow"></div>
          <div className="text">
            <h2>We Have Been Serving</h2>
            <h1>COFFEE</h1>
            <h3>* SINCE 1950 *</h3>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
