import TechMeetVision from "../sections/TechMeetVision";
import ModernTransformation from "../sections/ModernTransformation";
import IIIP from "../sections/IIIP";
import {
  modernTransformation,
  iiiP,
  digitalSuccessStories,
  technologyLeadingChange,
} from "../data/aboutUsData";
import DigitalSuccessStories from "../sections/DigitalSuccessStories";
import TechnologyLeadingChange from "../sections/TechnologyLeadingChange";
import Seo from "../components/Seo";

const AboutUs = () => {
  return (
    <>
      <Seo
        title="About Us – Experts in Tech Innovation"
        description="Learn about our expert team delivering advanced digital systems, scalable solutions, and future-ready strategies for businesses."
        // imageUrl=""
        keywords={[
          "digital experts",
          "scalable solutions",
          "advanced systems",
          "business innovation",
          "sustainable growth",
        ]}
      />
      <TechMeetVision />
      <ModernTransformation data={modernTransformation} />
      <IIIP data={iiiP} />
      <TechnologyLeadingChange data={technologyLeadingChange} />
      <DigitalSuccessStories data={digitalSuccessStories} />
    </>
  );
};

export default AboutUs;
