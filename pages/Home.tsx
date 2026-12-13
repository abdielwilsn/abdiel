import React from "react";
import { useData } from "../App";
import HeroSection from "../components/HeroSection";
import AffiliationsSection from "../components/AffiliationsSection";
import AboutSection from "../components/AboutSection";
import SocialLinksSection from "../components/SocialLinksSection";

const Home: React.FC = () => {
  const { homeData } = useData();

  return (
    <div className="space-y-12">
      <HeroSection name={homeData.name} bioTitle={homeData.bioTitle} />

      <AffiliationsSection
        affiliations={homeData.affiliations}
        coreTeam={homeData.coreTeam}
        creatorOf={homeData.creatorOf}
        volunteering={homeData.volunteering}
      />

      <AboutSection />

      <SocialLinksSection />

    </div>
  );
};

export default Home;
