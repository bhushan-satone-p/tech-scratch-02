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

const ModernizeWorkflowOperation = () => {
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
      posClass: "top-[46%] left-[46%]",
    },
    {
      icon: "SupportAndMaintenanceSvg",
      label: "Support and Maintenance",
      posClass: "top-[60%] left-[33%]",
    },
  ];

  const arrowsData = [
    { posClass: "lg:top-[20%] lg:left-[16%] xl:top-[24%] xl:left-[16%] 2xl:top-[18%] 2xl:left-[16%]" },
    { posClass: "lg:top-[35%] lg:left-[30%] xl:top-[36%] xl:left-[30%] 2xl:top-[34%] 2xl:left-[30%]" },
    { posClass: "lg:top-[52%] lg:left-[44%] xl:top-[50%] xl:left-[44%] 2xl:top-[50%] 2xl:left-[44%]" },
    { posClass: "lg:top-[72%] lg:left-[44%] xl:top-[70%] xl:left-[44%] 2xl:top-[70%] 2xl:left-[44%]" },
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
      className="mt-24 h-[300vh] relative w-full py-20"
      ref={containerRef}
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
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

        <div className="max-w-326 mx-auto h-full w-full flex flex-col items-center justify-start pt-12 relative z-10">
          <motion.h2
            className="text-3xl sm:text-5xl text-center mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Modernize Workflow <br /> Operations
          </motion.h2>
          <p className="text-white text-base font-light text-center mb-28">
            Our structured workflow combines strategy, creativity, and
            technology to streamline execution,<br className='md:block hidden' /> ensuring efficient delivery.
          </p>
          <div className="relative w-full h-screen mx-auto max-w-400 left-[16%] xl:scale-75 2xl:scale-100">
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
                  <div className="relative h-32 w-32">
                    <h4 className="text-lg font-medium text-center mb-4 p-2">
                      {label}
                    </h4>
                    <div className="relative">
                      <IsometricBoxSvg isActive={isActive} />
                      <div className="top-[20%] left-[32%] z-30 absolute w-12 h-auto">
                        {/* <img
                        src={`./images/svg/${icon}.svg`}
                        alt={label}
                        className="w-12 h-12"
                      /> */}
                        {
                          SpecificImageComponent ? (
                            <SpecificImageComponent isActive={isActive} />
                          ) : (
                            ""
                          )
                          // <img src={`/images/${imageUrl}.svg`} alt="" />
                        }
                        {/* <SpecificImageComponent isActive={isActive} /> */}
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
                    className="w-6 h-6"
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