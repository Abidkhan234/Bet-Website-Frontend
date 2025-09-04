import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import avatarimage from "../../../public/HomPage/Gaming-Section/avatar-img.png";
import Slider2 from "../UI/Slider2";
import { gamingSlideData } from "../../Constant/data.js";

const GamingSection = () => {
  return (
    <section className="bg-hero-3 w-full h-full lg:px-24 px-10 py-8">
      <div className="grid grid-cols-12 gap-3 h-full w-full">
        <div
          className={`w-full card-bg-img rounded-xl shrink-0 px-2 h-[430px] min-[789px]:col-span-4 col-span-12 max-[789px]:order-2 max-[789px]:max-h-[300px]`}
        >
          <div className="flex flex-col justify-between h-full w-full py-3">
            <div className="flex justify-end items-center">
              <span className="bg-[#71d100] py-1.5 px-1 font-medium text-base text-white rounded-md">
                Gaming
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-base text-white">
                Tekken 8 Championship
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
        <div className="min-[789px]:col-span-8 col-span-12 max-[789px]:order-1">
          <div className="flex flex-col h-full gap-4 justify-between overflow-hidden">
            <div className="flex flex-col gap-3">
              <h1 className="font-bold text-4xl text-[#71d100]">GAMING</h1>
              <p className="font-medium lg:text-sm text-[14px] text-justify text-white">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </p>
            </div>
            <div className="w-full">
              <Slider2 slideData={gamingSlideData} isClass={"Gaming"} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GamingSection;
