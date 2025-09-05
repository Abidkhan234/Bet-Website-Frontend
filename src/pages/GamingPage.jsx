import PageLayout2 from "../Layout/PageLayout2";
import heroImage from "../../public/GamingPage/Hero-section/gaming-banner-img-C72Xw4cC.png";
import { gamingCardData } from "../Constant/data";
import GamingSection from "../Components/RepeatedSection/GamingSection";

const GamingPage = () => {
  return (
    <div>
      <PageLayout2
        title={"Gaming"}
        bgUrl={heroImage}
        element={<GamingSection title={"Gaming"} cardData={gamingCardData} />}
      />
    </div>
  );
};

export default GamingPage;
