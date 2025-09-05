
import useUIContext from "../../../Context/UIContext";
import { items } from "../../Constant/data";
import Card from "../UI/Card";
import Slider from "../UI/Slider";

const LiveMatchesSection = ({ isHomePage, cardData }) => {
  const { selectedItem, setSelectedItem } = useUIContext();

  return (
    <section
      id="second-section"
      className={`bg-hero-2 h-full flex flex-col gap-5 text-white py-8 lg:px-24 px-10`}
    >
      <div className="flex flex-col gap-4">
        <h1 className="font-semibold sm:text-5xl text-4xl max-[375px]:text-center">
          Live <span className="text-[#71d100]">Matches</span>
        </h1>
        <p className="font-medium text-sm text-[#ffffffb3] max-w-[1200px] md:leading-6.5 leading-6 text-justify">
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
      {isHomePage ? (
        <div className="w-full h-full">
          <Slider slideData={cardData} />
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-12 gap-3">
            {cardData.map((v, i) => (
              <div key={i} className="lg:col-span-4 sm:col-span-6 col-span-12">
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
              </div>
            ))}
            :
          </div>
        </div>
      )}
    </section>
  );
};

export default LiveMatchesSection;
