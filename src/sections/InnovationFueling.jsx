import { useRef, useState, useEffect } from "react";
import { useScroll, useSpring } from "framer-motion";
import InnovationFuelingCard from "../components/InnovationFuelingCard";
import AnimatedHeading from "../components/AnimatedHeading";

const InnovationFueling = ({ data }) => {
  const containerRef = useRef(null);
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileOrTablet(window.innerWidth < 1280); // ----- switch to gird under 1024px
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001,
  });

  const headingTwo = [
    { text: "Innovation fueling growth with" },
    { br: true, className: "md:block hidden" },
    { text: "digital systems" },
  ];

  return (
    <section
      className="py-12 h-[60vh] px-6 lg:px-0"
      ref={containerRef}
      style={{
        height: isMobileOrTablet ? "auto" : "180vh",
      }}
    >
      <div
        className={
          isMobileOrTablet
            ? "flex flex-col items-center"
            : "sticky top-0 h-[68vh] flex flex-col items-center justify-center overflow-hidden"
        }
      >
        {/* <h2 className="text-3xl sm:text-5xl text-center">
          Innovation fueling growth with <br /> digital systems
        </h2> */}
        <AnimatedHeading textChunks={headingTwo} className="text-center" />
        {/* ----- dynamic card stage container ----- */}
        <div
          style={
            isMobileOrTablet
              ? {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr)",
                  gap: "24px",
                  width: "100%",
                  maxWidth: "900px",
                  marginTop: "48px",
                }
              : {
                  position: "relative",
                  width: "1100px",
                  height: "400px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: "32px",
                }
          }
        >
          {data.map((card, idx) => (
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
