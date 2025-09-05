import GamesSection from "../Components/RepeatedSection/GamesSection";
import { gamesCardData } from "../Constant/data";
import PageLayout2 from "../Layout/PageLayout2";
import bgImage from "../../public/GamesPage/hero-section/games-banner-img-DGFaDneu.png";

const GamesPage = () => {
  return (
    <div>
      <PageLayout2
        title={"General Games"}
        bgUrl={bgImage}
        element={<GamesSection cardData={gamesCardData} />}
      />
    </div>
  );
};

export default GamesPage;
