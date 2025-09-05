import HeroSection from "../Components/HomeSections/HeroSection.jsx";
import LiveMatchesSection from "../Components/RepeatedSection/LiveMatchesSection.jsx";
import bgImage from "../../public/LiveMatchesPage/Hero-section/live-matches-banner-img-DTuu40P_.png";
import PageLayout2 from "../Layout/PageLayout2.jsx";
import { sportsSlideData2 } from "../Constant/data.js";

const LiveMatchesPage = () => {
  return (
    <div>
      <PageLayout2
        title={"Live Matches"}
        bgUrl={bgImage}
        element={
          <LiveMatchesSection isHomePage={false} cardData={sportsSlideData2} />
        }
      />
    </div>
  );
};

export default LiveMatchesPage;
