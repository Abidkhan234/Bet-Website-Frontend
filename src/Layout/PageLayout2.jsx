import GamingSection from "../Components/RepeatedSection/GamingSection";
import HeroSection from "../Components/RepeatedSection/HeroSection";

const PageLayout2 = ({ title, bgUrl, element }) => {
  return (
    <div>
      <div className="">
        <div className="">
          <HeroSection title={title} bgUrl={bgUrl} />
        </div>
        <div className="">{element}</div>
      </div>
      <div className="w-full flex justify-center items-center my-4">
        <button className="font-medium text-lg text-white bg-[#71d100] py-2 px-3 cursor-pointer rounded-md">
          View more
        </button>
      </div>
    </div>
  );
};

export default PageLayout2;
