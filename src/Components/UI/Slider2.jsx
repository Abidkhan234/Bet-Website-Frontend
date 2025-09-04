import { Swiper, SwiperSlide } from "swiper/react";
import avatarimage from "../../../public/HomPage/Gaming-Section/avatar-img.png";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const Slider2 = ({ slideData, isClass }) => {
  return (
    <div className="flex flex-col gap-5">
      <div
        className={`flex ${
          isClass.includes("Gaming") ? "justify-start" : "justify-end"
        } items-center gap-5`}
      >
        <button
          className={`${isClass}-prev text-lg text-white cursor-pointer size-[30px] flex justify-center items-center border border-dashed rounded-full`}
        >
          <span>
            <FaArrowLeft />
          </span>
        </button>
        <button
          className={`${isClass}-next text-lg text-white cursor-pointer size-[30px] flex justify-center items-center border border-dashed rounded-full `}
        >
          <span>
            <FaArrowRight />
          </span>
        </button>
      </div>
      <>
        <Swiper
          slidesPerView={1}
          spaceBetween={15}
          grabCursor={true}
          loop={true}
          modules={[Navigation]}
          navigation={{
            nextEl: `.${isClass}-next`,
            prevEl: `.${isClass}-prev`,
          }}
          breakpoints={{
            1280: {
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
              <div
                className={`md:h-[225px] h-[280px] w-full card-bg-img-2 rounded-xl px-2`}
              >
                <div className="flex flex-col justify-between h-full w-full py-3">
                  <div className="flex justify-between items-center">
                    <p className="text-[#0074e0] font-semibold text-3xl">
                      FIFA
                    </p>
                    <span className="bg-[#71d100] py-1.5 px-1 font-medium text-base text-white rounded-md">
                      {isClass}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="font-medium text-base text-white">
                      {v.text}
                    </h2>
                    <div className="flex -space-x-4 rtl:space-x-reverse">
                      <img
                        className="w-10 h-10 border-2 object-cover border-white rounded-full dark:border-gray-800"
                        src={avatarimage}
                        alt=""
                      />
                      <img
                        className="w-10 h-10 border-2 object-cover border-white rounded-full dark:border-gray-800"
                        src={avatarimage}
                        alt=""
                      />
                      <img
                        className="w-10 h-10 border-2 object-cover border-white rounded-full dark:border-gray-800"
                        src={avatarimage}
                        alt=""
                      />
                      <img
                        className="w-10 h-10 border-2 object-cover border-white rounded-full dark:border-gray-800"
                        src={avatarimage}
                        alt=""
                      />
                      <button className="flex items-center justify-center w-10 h-10 text-xs font-medium text-white bg-gray-700 border-2 border-white rounded-full hover:bg-gray-600 dark:border-gray-800">
                        +6
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </>
    </div>
  );
};

export default Slider2;
