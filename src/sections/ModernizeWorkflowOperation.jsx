import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { useState, useRef } from "react";
import IsometricBoxSvg from "../components/IsometricBoxSvg";
import RequirementGatheringSvg from "../components/RequirementGatheringSvg";
import PrototypingSvg from "../components/PrototypingSvg";
import DesignSvg from "../components/DesignSvg";
import DevelopmentSvg from "../components/DevelopmentSvg";
import SupportAndMaintenanceSvg from "../components/SupportAndMaintenanceSvg";

// Moved outside to ensure consistent scope access
const ImageComponents = {
  RequirementGatheringSvg: RequirementGatheringSvg,
  PrototypingSvg: PrototypingSvg,
  DesignSvg: DesignSvg,
  DevelopmentSvg: DevelopmentSvg,
  SupportAndMaintenanceSvg: SupportAndMaintenanceSvg,
};

// Adjusted top values to fit within bounded height
const stepData = [
  {
    icon: "RequirementGatheringSvg",
    label: "Requirement Gathering",
    posClass: "top-[0%] left-[2%]",
  },
  {
    icon: "PrototypingSvg",
    label: "Prototyping",
    posClass: "top-[20%] left-[25%]",
  },
  {
    icon: "DesignSvg",
    label: "Design",
    posClass: "top-[40%] left-[50%]",
  },
  {
    icon: "DevelopmentSvg",
    label: "Development",
    posClass: "top-[60%] left-[75%]",
  },
  {
    icon: "SupportAndMaintenanceSvg",
    label: "Support and Maintenance",
    posClass: "top-[80%] left-[50%]",
  },
];

const arrowsData = [
  { posClass: "top-[20%] left-[20%]" },
  { posClass: "top-[40%] left-[44%]" },
  { posClass: "top-[60%] left-[70%]" },
  { posClass: "top-[80%] left-[68%]" },
];

const ModernizeWorkflowOperation = () => {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(null);
  const [visibleCount, setVisibleCount] = useState(0);

  // ----- monitor the scroll layout progression using framer motion hooks
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ----- map the 0-1 percentage seamlessly into numerical indexing frames (0 through 9)
  const itemsToShowProgress = useTransform(scrollYProgress, [0, 1], [0, 9]);

  // ----- keep the visible item states synced up during scroll events
  useMotionValueEvent(itemsToShowProgress, "change", (latest) => {
    setVisibleCount(Math.floor(latest));
  });

  return (
    <section
      className="h-[400vh] relative w-full mb-12 py-12"
      ref={containerRef}
    >
      <div className="sticky top-0 xl:h-[124vh] 2xl:h-screen w-full flex flex-col items-center justify-between py-6 lg:py-10 overflow-hidden">
        {/* Background Images */}
        <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
          <img
            src="./images/modernize-bg.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <img
            src="./images/modernize-bg-bg.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-screen"
          />
        </div>

        <div className="max-w-326 mx-auto h-full w-full  px-4 relative z-10">
          
          {/* ----- Header Section (Reduced Margins) ----- */}
          <div className="flex flex-col items-center text-center shrink-0">
            <motion.h2
              className="text-2xl sm:text-5xl text-center mb-2 lg:mb-4 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Modernize Workflow <br /> Operations
            </motion.h2>
            <p className="text-white text-xs sm:text-sm lg:text-base font-light text-center mb-4 lg:mb-8 max-w-xl">
              Our structured workflow combines strategy, creativity, and
              technology to 
              <br className="md:block hidden" /> streamline execution, ensuring efficient delivery.
            </p>
          </div>

          {/* ----- Diagram Canvas Container (Fixed Max Height + Dynamic Scale) ----- */}
          <div className="relative flex flex-col items-center justify-between w-full max-w-5xl h-[400px] sm:h-[540px] lg:h-[620px] mx-auto scale-75 sm:scale-85 lg:scale-90 xl:scale-100 origin-top transition-transform">
            
            {/* ----- render steps ----- */}
            {stepData.map((step, idx) => {
              const { label, posClass, icon } = step;
              const isActive = activeIdx === idx;
              const sequenceIdx = idx * 2;
              const isVisible = visibleCount >= sequenceIdx + 1;
              const SpecificImageComponent = ImageComponents[icon];

              return (
                <motion.div
                  key={`step-${idx}`}
                  className={`absolute flex flex-col items-center ${posClass}`}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    y: isVisible ? 0 : 32,
                    scale: isVisible ? 1 : 0.75,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                >
                  {/* ----- isometric box container ----- */}
                  <div className="relative h-28 w-28 sm:h-32 sm:w-32">
                    <h4 className="text-xs sm:text-sm lg:text-base font-medium text-center mb-2 text-white leading-tight">
                      {label}
                    </h4>
                    <div className="relative">
                      <IsometricBoxSvg isActive={isActive} />
                      <div className="top-[20%] left-[32%] z-30 absolute w-10 sm:w-12 h-auto">
                        {SpecificImageComponent ? (
                          <SpecificImageComponent isActive={isActive} />
                        ) : null}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* ----- render arrow connectors ----- */}
            {arrowsData?.map((arrow, idx) => {
              const sequenceIdx = idx * 2 + 1;
              const isVisible = visibleCount >= sequenceIdx + 1;
              const isLastArrow = idx === arrowsData.length - 1;
              const rotationClass = isLastArrow
                ? "rotate-[130deg]"
                : "rotate-[14deg]";

              return (
                <motion.div
                  key={`arrow-${idx}`}
                  className={`absolute ${arrow.posClass} ${rotationClass}`}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isVisible ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <img
                    src="./images/svg/arrow.svg"
                    alt="arrow"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ModernizeWorkflowOperation;