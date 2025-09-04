import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import icon from "../../../public/HomPage/hero-section/mouse-img.png";
import MenuButton from "../UI/MenuButton";

const listItmes = [
  {
    text: "All Categories",
  },
  {
    text: "Football",
  },
  {
    text: "Basketball",
  },
  {
    text: "Cricket",
  },
  {
    text: "Baseball",
  },
];

const HeroSection = () => {
  return (
    <section className="relative text-white">
      <div className={`min-h-[95vh] w-full bg-hero relative`}>
        <div className="w-full max-w-[700px] opacity-80 absolute bottom-[15%] translate-y-[-15%] left-[50%] translate-x-[-50%] p-2 bg-[#15191f] border-2 border-[#434c58] rounded-2xl flex justify-between gap-2 items-center">
          <div className="min-[425px]:basis-[150px] basis-[120px] shrink-0">
            <MenuButton items={listItmes} />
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
        <div className="absolute bottom-0 left-[50%] translate-x-[-50%] w-full max-w-[150px] ">
          <a
            href="#second-section"
            className="flex flex-col gap-1 items-center text-white"
          >
            <div className="">
              <img src={icon} alt="" />
            </div>
            <p>Scroll down</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
