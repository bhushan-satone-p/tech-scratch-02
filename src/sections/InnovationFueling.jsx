import { useRef, useState, useEffect } from "react";
import { useScroll, useSpring } from "framer-motion";
import InnovationFuelingCard from "../components/InnovationFuelingCard";
import AnimatedHeading from "../components/AnimatedHeading";

const InnovationFueling = ({ data }) => {
  const containerRef = useRef(null);
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileOrTablet(window.innerWidth < 1280);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"], // Updated start trigger for smooth scroll sticky track
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 25,
    restDelta: 0.001,
  });

  const headingTwo = [
    { text: "Innovation fueling growth with" },
    { br: true, className: "md:block hidden" },
    { text: "digital systems" },
  ];

  return (
    <section
      ref={containerRef}
      className={`relative w-full px-6 lg:px-0 py-12 ${
        isMobileOrTablet ? "h-auto" : "h-[220vh]"
      }`}
    >
      <div
        className={
          isMobileOrTablet
            ? "flex flex-col items-center max-w-6xl mx-auto"
            : "sticky top-0 h-screen w-full max-h-screen flex flex-col items-center justify-center overflow-hidden"
        }
      >
        {/* Header Section */}
        <AnimatedHeading textChunks={headingTwo} className="text-center" />
        <p className="mb-6 text-base sm:text-lg text-center mt-4 max-w-2xl">
          Our focus is delivering innovative technology solutions that enhance
          performance, <br className="hidden sm:block" /> drive growth, and
          create lasting business value.
        </p>

        <div className="absolute top-2/3 -translate-y-1/2 left-1/2 -translate-x-1/2 pointer-events-none z-30">
          <img
            src="./images/innovation-fuelling-bg.png"
            alt="innovation-fueling-bg"
            className="w-full object-cover h-full"
          />
        </div>
        {/* Card Stage Container */}
        <div
          className={
            isMobileOrTablet
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-225 mt-8"
              : "relative w-full max-w-275 h-105 flex items-center justify-center mt-6"
          }
        >
          {data?.map((card, idx) => (
            <InnovationFuelingCard
              key={idx}
              card={card}
              idx={idx}
              progress={smooth}
              isMobileOrTablet={isMobileOrTablet}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InnovationFueling;
