import IsometricBoxSvgNew from "../components/IsometricBoxSvgNew";
import RequirementGatheringSvg from "../components/RequirementGatheringSvg";
import PrototypingSvg from "../components/PrototypingSvg";
import DesignSvg from "../components/DesignSvg";
import DevelopmentSvg from "../components/DevelopmentSvg";
import SupportAndMaintenanceSvg from "../components/SupportAndMaintenanceSvg";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { useState, useRef } from "react";

const ModernizeWorkFlowOperationNew = () => {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(null);
  const [visibleCount, setVisibleCount] = useState(0);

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
      posClass: "top-10 left-[8%]",
    },
    {
      icon: "PrototypingSvg",
      label: "Prototyping",
      posClass: "top-28 left-[28%]",
    },
    {
      icon: "DesignSvg",
      label: "Design",
      posClass: "top-48 left-[48%]",
    },
    {
      icon: "DevelopmentSvg",
      label: "Development",
      posClass: "top-[17rem] left-[68%]",
    },
    {
      icon: "SupportAndMaintenanceSvg",
      label: "Support and Maintenance",
      posClass: "top-[26rem] left-[48%]",
    },
  ];

  const arrowsData = [
    {
      posClass: "absolute top-[135px] left-[35.5%] w-6 h-6",
    },
    {
      posClass: "absolute top-[215px] left-[45.5%] w-6 h-6",
    },
    {
      posClass: "absolute top-[295px] left-[65%] w-6 h-6",
    },
    {
      posClass: "absolute top-[440px] left-[70%] w-6 h-6",
    },
  ];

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
      className="relative w-full min-h-screen flex items-center justify-center p-6 overflow-hidden max-w-326 mx-auto"
      ref={containerRef}
    >
      {/* --- --- --- background image --- --- --- */}
      <div className=""></div>

      <div className="relative py-12 w-full">
        {/* --- --- --- desktop --- --- --- */}
        <div className="hidden lg:block relative w-full h-162">
          {/* --- --- --- arrow --- --- --- */}
          {/* <div className="absolute inset-0 pointer-events-none z-10">
            {arrowsData.map((arrow, idx) => (
              <div className={arrow.posClass} key={idx}>
                <img
                  src="./images/svg/arrow.svg"
                  alt="arrow"
                  className="w-6 h-6"
                />
              </div>
            ))}
          </div> */}

          <div className="absolute inset-0 pointer-events-none z-10">
            {arrowsData.map((arrow, idx) => {
              const sequenceIdx = idx * 2 + 1;
              const isVisible = visibleCount >= sequenceIdx + 1;
              const isLastArrow = idx === arrowsData.length - 1;
              const rotationClass = isLastArrow
                ? "rotate-[130deg]"
                : "rotate-[14deg]";
              return (
                <motion.div
                  key={`arrow-${idx}`}
                  className={`${arrow.posClass} ${rotationClass}`}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isVisible ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <img
                    src="./images/svg/arrow.svg"
                    alt="arrow"
                    className="w-6 h-6"
                  />
                </motion.div>
              );
            })}
          </div>

          {/* --- --- --- node render loop  --- --- --- */}
          {stepData.map((step, idx) => {
            const { label, posClass, icon } = step;
            const isActive = activeIdx === idx;
            const sequenceIdx = idx * 2;
            const isVisible = visibleCount >= sequenceIdx + 1;
            const SpecificImageComponent = ImageComponents[icon];

            return (
              <motion.div
                key={idx}
                className={`absolute ${posClass} flex flex-col items-center text-center transition-transform hover:scale-105 duration-300 z-20`}
                animate={{
                  opacity: isVisible ? 1 : 0,
                  y: isVisible ? 0 : 32,
                  scale: isVisible ? 1 : 0.75,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
              >
                {/* --- --- --- title --- --- --- */}
                <h3 className="text-white font-medium text-sm xl:text-base mb-4 tracking-wide max-w-45">
                  {label}
                </h3>

                <div
                  className="relative group cursor-pointer"
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    y: isVisible ? 0 : 32,
                    scale: isVisible ? 1 : 0.75,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                >
                  <IsometricBoxSvgNew isActive={isActive} />
                  <div className="absolute -top-3 left-0 w-32 h-20 rounded-3xl transform rotate-[-28deg] skew-x-38 flex items-center justify-center border-t bg-">
                    <div className="transform skew-x-38 rotate-28 flex items-center justify-center">
                      {SpecificImageComponent ? (
                        <SpecificImageComponent isActive={isActive} />
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ModernizeWorkFlowOperationNew;
