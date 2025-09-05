import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import Card from "./Card";

const Slider = ({ slideData }) => {
  return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={15}
        grabCursor={true}
        loop={true}
        breakpoints={{
          1024: {
            slidesPerView: 3,
          },
          640: {
            slidesPerView: 2,
          },
        }}
        className="h-full w-full"
      >
        {slideData.map((v, i) => (
          <SwiperSlide key={i}>
            <Card
              team1={v.team1}
              team2={v.team2}
              team1Image={v.team1Image}
              team2Image={v.team2Image}
              team1Score={v.team1Score}
              team2Score={v.team1Score}
              title={v.title}
              stadiumName={v.stadiumName}
              liveTime={v.liveTime}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default Slider;
