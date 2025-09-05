import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { listItmes } from "../../Constant/data.js";
import MenuButton from "../UI/MenuButton.jsx";

const HeroSection = ({ title, bgUrl }) => {
  return (
    <section className="relative text-white">
      <div
        className={`min-h-[95vh] w-full relative bg-no-repeat bg-cover bg-center`}
        style={{ backgroundImage: `url(${bgUrl})` }}
      >
        <div className="absolute bottom-[28%] translate-y-[-15%] left-[50%] translate-x-[-50%]">
          <h1 className="font-bold sm:text-6xl text-5xl uppercase">{title}</h1>
        </div>
        <div className="w-full max-w-[700px] opacity-80 absolute bottom-[15%] translate-y-[-15%] left-[50%] translate-x-[-50%] p-2 bg-[#15191f] border-2 border-[#434c58] rounded-2xl flex justify-between gap-2 items-center">
          <div className="min-[425px]:basis-[150px] basis-[120px] shrink-0">
            <MenuButton items={listItmes} bgColor={"#15191f"}  />
          </div>
          <div className="basis-full">
            <input
              type="text"
              className="w-full outline-none placeholder:text-white"
              placeholder="Search"
            />
          </div>
          <div className="basis-[160px]">
            <button className="w-full flex justify-center items-center gap-1 font-medium text-lg bg-[#71d100] py-1 rounded-md cursor-pointer">
              <span>
                <HiOutlineMagnifyingGlass />
              </span>
              <span>GO</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
