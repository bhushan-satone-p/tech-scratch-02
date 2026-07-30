import { useState } from "react"; // Added useEffect
import IsometricBoxSvg from "../components/IsometricBoxSvg";
import RequirementGatheringSvg from "../components/RequirementGatheringSvg";
import PrototypingSvg from "../components/PrototypingSvg";
import DesignSvg from "../components/DesignSvg";
import DevelopmentSvg from "../components/DevelopmentSvg";
import SupportAndMaintenanceSvg from "../components/SupportAndMaintenanceSvg";
import { motion } from "framer-motion";

const ModernizeWorkflowOperation = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const ImageComponents = {
    RequirementGatheringSvg: RequirementGatheringSvg,
    PrototypingSvg: PrototypingSvg,
    DesignSvg: DesignSvg,
    DevelopmentSvg: DevelopmentSvg,
    SupportAndMaintenanceSvg: SupportAndMaintenanceSvg,
  };

  const stepData = [
    {
      icon: "RequirementGatheringSvg",
      label: "Requirement Gathering",
      posClass: "-top-[8%] left-[4%]",
    },
    {
      icon: "PrototypingSvg",
      label: "Prototyping",
      posClass: "top-[12%] left-[18%]",
    },
    {
      icon: "DesignSvg",
      label: "Design",
      posClass: "top-[28%] left-[32%]",
    },
    {
      icon: "DevelopmentSvg",
      label: "Development",
      posClass: "top-[48%] left-[48%]",
    },
    {
      icon: "SupportAndMaintenanceSvg",
      label: "Support and Maintenance",
      posClass: "top-[58%] left-[28%]",
    },
  ];

  return (
    <section className="py-12 container mx-auto">
      <motion.h2
        className="text-3xl sm:text-5xl mb-7 lg:mb-28 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        Modernize workflow <br className="md:block hidden" /> operations
      </motion.h2>
      <p className="text-white text-base font-light lg:w-200 text-center">
        Our structured workflow combines strategy, creativity, and technology to streamline execution, ensuring efficient delivery.
      </p>
      <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
        {stepData.map((step, idx) => {
          const SpecificImageComponent = ImageComponents[step.icon];
          const isCurrentlyHovered = hoveredIdx === idx;
          return (
            <div
              className="flex justify-center flex-col items-center gap-8 bg-white/8 rounded-2xl p-6"
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <h4 className="text-xl font-medium text-center">{step?.label}</h4>              
              <div className="relative w-32 h-32">
                {/* ----- pass the dynamic hover state as a prop ----- */}
                <IsometricBoxSvg isActive={isCurrentlyHovered} />
                <div className="top-[20%] left-[32%] z-30 absolute w-12 h-auto">
                  {SpecificImageComponent ? (
                    <SpecificImageComponent isActive={isCurrentlyHovered} />
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ModernizeWorkflowOperation;
