import {
  technologies,
  digitalArchitectsData,
  innovationFueling,
} from "../data/technologyData";
import Technologies from "../sections/Technologies";
// import DigitalConnections from "../sections/DigitalConnections";
import Seo from "../components/Seo";
import GlowEffectLine from "../sections/GlowEffectLine";
import InnovateBuildScale from "../sections/InnovateBuildScale";
import DigitalArchitects from "../sections/DigitalArchitects";
import InnovationFueling from "../sections/InnovationFueling";
// import Rough from './Rough';

const Technology = () => {
  return (
    <>
      <Seo
        title="Advanced Digital Systems and Smart Solutions"
        description="Explore cutting-edge systems, future-ready platforms, and innovative solutions crafted to accelerate business performance."
        // imageUrl=""
        keywords={[
          "digital systems",
          "smart solutions",
          "scalable platforms",
          "innovative services",
        ]}
      />
      <InnovateBuildScale />
      <GlowEffectLine />
      <InnovationFueling data={innovationFueling} />
      <Technologies data={technologies} />
      <DigitalArchitects data={digitalArchitectsData} />
      {/* <DigitalConnections /> */}
      {/* <Rough data={digitalArchitectsData} /> */}
    </>
  );
};

export default Technology;
