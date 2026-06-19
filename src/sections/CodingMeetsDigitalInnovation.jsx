import { useRef, useEffect, useState } from "react";
import DynamicInteractiveIcon from "../components/DynamicInteractiveIcon";
import { motion, useInView } from "framer-motion";

const CodingMeetsDigitalInnovation = ({ data }) => {
  const sectionRef = useRef(null);
  // const ref = useRef(null);
  const inView = useInView(sectionRef, { once: true });
  // const shouldReduceMotion = useReducedMotion();
  // const spring = { type: 'spring', stiffness: 200, damping: 22, delay: 3};

  // ----- triggers when exactly 25% of the section enters the viewport
  // const isActivated = useInView(sectionRef, { once: true });

  const [isActivated, setIsActivated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || isActivated) return;

      // ----- get the bounding box of the section relative to the viewport
      const rect = sectionRef.current.getBoundingClientRect();

      // ----- check if the top of the section has entered the viewport from the bottom
      // ----- but ensure the user is scroll down from teh top, not jumping from the footer.
      // ----- rect.top is the distance from the top fo the viewport to the top of the section
      if (rect.top <= window.innerHeight * 0.75 && rect.top > 0) {
        setIsActivated(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // ----- run an initial check on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isActivated]);

  return (
    <section
      className="pt-12 xs:relative h-[74vh] xs:h-[94vh] md:h-screen flex flex-col items-center container mx-auto"
      ref={sectionRef}
    >
      <div className="text-center">
        <motion.h2
          className="text-4xl sm:text-6xl mb-5 lg:w-lg mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          Coding meets digital innovation
        </motion.h2>
        <p className="text-[#666] lg:w-160 mx-auto text-2xl">
          Elevate your projects with streamlined code. Crafting efficient
          solutions for cutting-edge platforms.
        </p>
      </div>

      <div className="xl:hidden block mt-12">
        <img
          src="./images/coding-meets-digital-innovation-mobile.png"
          alt="coding-meets-digital-innovation"
        />
      </div>

      {/* ----- ----- main studio scene container ----- ----- */}
      <div className="relative w-full z-20 h-96 xs:h-105 max-w-255 xl:block hidden">
        {/* ----- transparent background ellipse tracks ----- */}
        <div className="absolute inset-0 flex items-center justify-center mt-20 xs:mt-72 sm:mt-82">
          <img
            src="./images/inner-ellipse.png"
            alt="inner-ellipse"
            className="absolute w-[60%]"
          />
          <img
            src="./images/middle-ellipse.png"
            alt="middle-ellipse"
            className="absolute w-[80%]"
          />
          <img
            src="./images/outer-ellipse.png"
            alt="outer-ellipse"
            className="absolute w-full"
          />
        </div>

        {/* ----- ----- dynamic interactive icon array ----- ----- */}
        {data?.map((pin, idx) => {
          const isLast = idx === data.length - 1;

          return (
            <DynamicInteractiveIcon
              isActivated={inView}
              isLast={isLast}
              pin={pin}
              key={idx}
            />
          );
        })}

        {/* ----- ----- center robo ----- ----- */}
        <motion.div
          className="absolute left-1/2 top-36 xs:top-60 md:top-58 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          initial={{ opacity: 0, y: -380 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 15, damping: 10, delay: 2 }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full sm:w-[84%] md:w-[78%] lg:w-[64%] xl:w-[58%] object-cover"
          >
            <source src="./videos/robot.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingMeetsDigitalInnovation;
