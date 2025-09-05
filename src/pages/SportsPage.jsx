import React from "react";
import heroImage from "../../public/SportsPage/hero-section/sports-banner-img-DqiapWsV.png";
import PageLayout2 from "../Layout/PageLayout2";
import { sportsCardData } from "../Constant/data";
import GamingSection from "../Components/RepeatedSection/GamingSection";

const SportsPage = () => {
  return (
    <div>
      <PageLayout2
        title={"Sports"}
        bgUrl={heroImage}
        element={<GamingSection title={"Sports"} cardData={sportsCardData} />}
      />
    </div>
  );
};

export default SportsPage;
