import CommonButton from "../components/CommonButton";
import { motion, easeInOut, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const InnovationAtCore = () => {
  const scrollTrackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  // Keep transformations perfectly synced
  const xMovement = useTransform(scrollYProgress, [0, 1], ["200vw", "-140vw"]);
  const yMovement = useTransform(scrollYProgress, [0, 1], ["-140vh", "140vh"]);

  return (
    /* 1. Track height only applies on desktop (lg:). Mobile scales naturally with normal flow. */
    <div ref={scrollTrackRef} className="relative h-auto lg:h-[300vh]">
      {/* 2. 'sticky' and 'h-screen' features are isolated to lg screens to prevent content clipping on mobile */}
      <div className="w-full overflow-hidden flex items-center bg-[url('./images/leading-the-charge-slope.png')] bg-no-repeat bg-contain bg-bottom-right lg:sticky lg:top-0 lg:h-screen">
        {/* 3. Replaced h-screen with adaptive padding on smaller screens */}
        <section className="container min-h-screen lg:h-screen mx-auto grid items-center justify-center z-10 grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-10 py-16 lg:py-0 px-6 sm:px-12 lg:px-4">
          {/* ----- left side ----- */}
          <div className="text-center lg:text-left">
            <motion.h2
              className="text-4xl sm:text-6xl py-4"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            >
              Where innovation meets business growth
            </motion.h2>
            <p className="text-(--text-color) text-xl sm:text-2xl mb-8 lg:mb-16">
              Empowering organizations with robust technology, we drive progress
              through advanced software, systems, and digital solutions
            </p>
            <CommonButton text="Learn more" path="/service" />
          </div>

          {/* ----- right side ----- */}
          <div className="flex items-center justify-center">
            <motion.img
              src="./images/leading-the-charge.png"
              alt="leading-the-charge"
              className="w-[50%] xs:w-[40%] sm:w-[35%] lg:w-[50%] h-auto"
              initial={{ rotateY: 180, opacity: 1, scale: 0.9 }}
              animate={{ rotateY: 0, scale: 1 }}
              transition={{
                duration: 2,
                delay: 0.3,
                ease: easeInOut,
              }}
            />
          </div>
        </section>

        {/* ----- Scroll-bound Running Image ----- */}
        {/* 4. hidden on mobile (hidden lg:block) to optimize rendering performance and prevent horizontal layout breaks */}
        <div className="hidden lg:block absolute inset-0 overflow-hidden pointer-events-none z-0">
          <motion.img
            style={{ x: xMovement, y: yMovement }}
            src="./images/bgd.png"
            alt="Running background"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover h-auto w-auto max-w-none"
          />
        </div>
      </div>
    </div>
  );
};

export default InnovationAtCore;
