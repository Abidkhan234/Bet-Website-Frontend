import FooterUpperSection from "../Components/Home/FooterUpperSection";
import GamesSection from "../Components/Home/GamesSection";
import GamingSection from "../Components/Home/GamingSection";
import HeroSection from "../Components/Home/HeroSection";
import LiveMatchesSection from "../Components/Home/LiveMatchesSection";
import SportSection from "../Components/Home/SportSection";

const HomePage = () => {
  return (
    <div>
      <div>
        <HeroSection />
      </div>
      <div>
        <LiveMatchesSection />
      </div>
      <div>
        <GamingSection />
      </div>
      <div>
        <SportSection />
      </div>
      <div>
        <GamesSection />
      </div>
      <div>
        <FooterUpperSection />
      </div>
    </div>
  );
};

export default HomePage;
