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
  const xMovement = useTransform(scrollYProgress, [0, 1], ["120vw", "-116vw"]);
  const yMovement = useTransform(scrollYProgress, [0, 1], ["-100vh", "100vh"]);

  return (
    <div ref={scrollTrackRef} className="relative h-auto lg:h-[300vh]">
      <div className="w-full overflow-hidden flex items-center lg:sticky lg:top-0 lg:h-screen">
      <div className="absolute right-[-20%] lg:block hidden">
        <img
          src="./images/leading-the-charge-slope.png"
          alt="slope"
          className="bg-no-repeat bg-contain bg-bottom-right"
        />
        <img src="./images/where-innovation-bottom-bg.png" alt="" />
      </div>
        <section className="max-w-326 min-h-screen lg:h-screen mx-auto grid items-center justify-center z-10 grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-10 py-16 lg:py-0 px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
          {/* ----- left side ----- */}
          <div className="text-center lg:text-left">
            <motion.h2
              className="text-3xl sm:text-5xl py-4"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            >
              Where innovation meets business growth
            </motion.h2>
            <p className="text-white text-base font-light mb-4">
              Empowering organizations with robust tools, we drive progress
              through advanced software, intelligent systems, and modern
              technology-enabled solutions that enhance efficiency.
            </p>
            <p className="text-white text-base font-light mb-4 sm:mb-8">
              By combining strategic thinking, technical expertise, and creative
              problem-solving, we develop reliable digital solutions that
              streamline operations, and improve user experiences.
            </p>
            <CommonButton text="Know Us" path="/about-us" />
          </div>

          {/* ----- right side ----- */}
          <div className="flex items-center justify-center">
            <motion.img
              src="./images/leading-the-charge.png"
              alt="leading-the-charge"
              className="w-[50%] xs:w-[40%] sm:w-[35%] lg:w-[42%] h-auto"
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
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover h-auto w-[20%] xl:w-auto max-w-none"
          />
        </div>
      </div>
    </div>
  );
};

export default InnovationAtCore;
