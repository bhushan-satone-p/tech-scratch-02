import InnovationHub from "../sections/InnovationHub";
import DigitalExcellence from "../sections/DigitalExcellence";
import { digitalExcellence, techPins, services } from "../data/homeData";
import Seo from "../components/Seo";
import HomeBanner from "../sections/HomeBanner";
import CodingMeetsDigitalInnovation from "../sections/CodingMeetsDigitalInnovation";
import TechEmpowerment from "../sections/TechEmpowerment";
import TechEmpowermentDummy from '../sections/TechEmpowermentDummy';
import TechEmpowermentNew from '../sections/TechEmpowermentNew';
import InnovationAtCore from '../sections/InnovationAtCore';
import ModernizeWorkflowOperation from '../sections/ModernizeWorkflowOperation';
import ModernizeWorkflowOperationMobile from "../sections/ModernizeWorkflowOperationMobile";
import ModernizeWorkFlowOperationDummy from '../sections/ModernizeWorkFlowOperationDummy';
// import RoughTwo from './RoughTwo';
import CodingMeetsDigitalInnovationDummy from '../sections/CodingMeetsDigitalInnovationDummy';
import ModernizeWorkFlowOperationNew from '../sections/ModernizeWorkFlowOperationNew';
import CodingMeetsDigitalInnovationNew from '../sections/CodingMeetsDigitalInnovationNew';

const Home = () => {
  return (
    <>
      <Seo
        title="Smart Digital Solutions for Modern Businesses"
        description="Discover innovative services in web, app, IoT, API development, and cybersecurity designed for scalable business growth."
        // imageUrl=""
        keywords={[
          "digital solutions",
          "web development",
          "app development",
          "cybersecurity",
          "IoT services",
          "API development",
          "scalable growth",
        ]}
      />
      <HomeBanner />
      <InnovationAtCore />
      {/* <RoughTwo /> */}
      <InnovationHub />
      <DigitalExcellence data={digitalExcellence} />
      {/* <TechEmpowerment data={services} /> */}
      {/* <TechEmpowermentDummy /> */}
      <TechEmpowermentNew data={services} />
      <div className='lg:block hidden'>
        <ModernizeWorkflowOperation />
      </div>
      <div className='lg:hidden block'>
        <ModernizeWorkflowOperationMobile />
      </div>
      {/* <ModernizeWorkFlowOperationDummy /> */}
      {/* <ModernizeWorkFlowOperationNew /> */}
      {/* <CodingMeetsDigitalInnovation data={techPins} /> */}
      {/* <CodingMeetsDigitalInnovationDummy /> */}
      <CodingMeetsDigitalInnovationNew data={techPins} />
    </>
  );
};

export default Home;
