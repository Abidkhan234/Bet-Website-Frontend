import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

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
            <div className="w-full h-full flex flex-col gap-2 bg-linear-to-r from-[#3f4552] to-[#242831] py-1.5 rounded-2xl">
              <div className="border-b-2 border-[#000] py-2 px-1">
                <h2 className="text-white font-bold text-lg">{v.title}</h2>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-[#f87171] text-lg">
                  {v.liveTime}
                </h3>
              </div>
              <div className="flex justify-between items-center px-5">
                <div className="flex flex-col gap-1 items-center">
                  <img
                    src={v.team1Image}
                    alt=""
                    className="size-[30px] object-cover"
                  />
                  <span className="text-lg text-[#f87171] font-medium uppercase">
                    {v.team1}
                  </span>
                </div>
                <div className="flex gap-2.5 font-semibold text-2xl items-center">
                  <h4>{v.team1Score}</h4> : <h4>{v.team2Score}</h4>
                </div>
                <div className="">
                  <div className="flex flex-col gap-1 items-center">
                    <img
                      src={v.team2Image}
                      alt=""
                      className="size-[30px] object-cover"
                    />
                    <span className="text-lg text-[#f87171] font-medium uppercase">
                      {v.team2}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h2 className="font-medium text-base">{v.stadiumName}</h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default Slider;
