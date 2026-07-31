import CommonButton from "../components/CommonButton";
import { motion } from "framer-motion";

const HomeBanner = () => {
  const springTransition = {
    type: "spring",
    stiffness: 20,
    damping: 12,
    mass: 0.8,
  };

  return (
    <section className="h-[30vh] sm:h-[40vh] md:h-[50vh] xl:h-[70vh] 2xl:h-[90vh] relative sm:py-0 py-8 px-6 sm:px-0">
      <motion.div
        className="absolute z-10 -top-26 md:-top-28 xl:-top-48 hidden sm:block"
        initial={{ y: '-100vh', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...springTransition, duration: 0.8 }}
        style={{ willChange: "transform, opacity" }}
      >
        <img src="./images/svg/home-banner-bg.svg" alt="home-banner-bg" />
      </motion.div>

      <div className="sm:absolute z-20 sm:top-28 lg:top-52 2xl:top-80 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 text-center overflow-hidden w-full">
        <h1 className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl lg:text-[148px] xl:text-[160px] 2xl:text-[240px] mb-8 2xl:mb-16">
          <motion.span
            className="inline-block"
            initial={{ x: '-100vw', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ ...springTransition, delay: 0.4 }}
            style={{ willChange: "transform, opacity" }}
          >
            Tech
          </motion.span>
          <motion.span
            className="inline-block"
            initial={{ x: '100vw', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ ...springTransition, delay: 0.4 }}
            style={{ willChange: "transform, opacity" }}
          >
            Sphere
          </motion.span>
        </h1>
        <p className="text-lg sm:text-xl font-semibold mb-6">Inspiring Change Through Technology</p>
        <CommonButton text="Explore more" path="/service" />
      </div>
    </section>
  );
};

export default HomeBanner;
