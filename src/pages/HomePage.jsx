import FooterUpperSection from "../Components/HomeSections/FooterUpperSection";
import GamesSection from "../Components/RepeatedSection/GamesSection";
import GamingSection from "../Components/HomeSections/GamingSection";
import HeroSection from "../Components/HomeSections/HeroSection";
import LiveMatchesSection from "../Components/RepeatedSection/LiveMatchesSection";
import SportSection from "../Components/HomeSections/SportSection";
import bannerImage from "../../public/HomPage/hero-section/banner-bg-CRC23QtO.png";
import { gamesCardData, sportsSlideData } from "../Constant/data";

const HomePage = () => {
  return (
    <div>
      <div>
        <HeroSection bgImageUrl={bannerImage} />
      </div>
      <div>
        <LiveMatchesSection isHomePage={true} cardData={sportsSlideData} />
      </div>
      <div>
        <GamingSection />
      </div>
      <div>
        <SportSection />
      </div>
      <div>
        <GamesSection cardData={gamesCardData} />
      </div>
      <div>
        <FooterUpperSection />
      </div>
    </div>
  );
};

export default HomePage;
