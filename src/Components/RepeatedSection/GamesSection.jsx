import { gamesCardData } from "../../Constant/data";
import avatarimage from "../../../public/HomPage/Gaming-Section/avatar-img.png";
const GamesSection = ({cardData}) => {
  return (
    <section className="w-full h-full lg:px-24 px-10 py-8 bg-[#15191f] flex flex-col gap-5 text-white">
      <div className="flex flex-col gap-3 items-center text-center">
        <h1 className="font-bold text-4xl">
          <span className="text-[#71d100]">GENERAL</span> GAMES
        </h1>
        <p className="font-medium text-sm leading-5.5">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book.
        </p>
      </div>
      <div className="grid grid-cols-12 gap-5 w-full h-full">
        {cardData.map((v, i) => (
          <div
            className={`lg:col-span-3 md:col-span-4 sm:col-span-6 col-span-12 h-[250px] w-full bg-no-repeat bg-center bg-cover rounded-xl px-1 py-2`}
            style={{ backgroundImage: `url(${v.image})` }}
            key={i}
          > 
            <div className="flex flex-col gap-2 justify-end h-full">
              <h3>{v.text}</h3>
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
        ))}
      </div>
    </section>
  );
};

export default GamesSection;
