import useUIContext from "../../../Context/UIContext";
import { items, sportsSlideData } from "../../Constant/data";
import Slider from "../UI/Slider";

const LiveMatchesSection = () => {
  const { selectedItem, setSelectedItem } = useUIContext();

  return (
    <section
      id="second-section"
      className={`bg-hero-2 h-full flex flex-col gap-5 text-white py-8 lg:px-24 px-10`}
    >
      <div className="flex flex-col gap-4">
        <h1 className="font-semibold sm:text-7xl min-[425px]:text-5xl text-4xl max-[375px]:text-center">
          Live <span className="text-[#71d100]">Matches</span>
        </h1>
        <p className="font-medium md:text-lg text-sm text-[#ffffffb3] max-w-[1200px] md:leading-6.5 leading-6 text-justify">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book.
        </p>
      </div>
      <div className="flex gap-7 max-[451px]:justify-between items-center flex-wrap">
        {items.map((v, i) => (
          <button
            className={`flex items-center gap-3 max-[451px]:basis-[40%] py-2 px-3 cursor-pointer rounded-4xl max-[451px]:justify-center ${
              selectedItem == i ? "bg-[#71d100] text-black " : "bg-[#232832]"
            }`}
            key={i}
            onClick={() => setSelectedItem(i)}
          >
            {v?.icon && (
              <img
                src={v?.icon}
                alt=""
                className="min-[375px]:size-7 size-6 object-cover"
              />
            )}
            <span className="font-medium min-[375px]:text-base text-sm">
              {v.text}
            </span>
          </button>
        ))}
      </div>
      <div className="w-full h-full">
        <Slider slideData={sportsSlideData} />
      </div>
    </section>
  );
};

export default LiveMatchesSection;
