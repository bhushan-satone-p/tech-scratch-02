import { motion } from "framer-motion";

const TimeLineRowServiceCards = ({ service }) => {
  const { title, description, subtext, icon, align } = service;

  // ----- ----- abstract the animation states into shared variants
  const slideVariants = {
    hiddenLeft: { opacity: 0, x: -300 },
    hiddenRight: { opacity: 0, x: 300 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // ----- ----- abstract the viewport setting
  const viewportConfig = { once: true, margin: "0px 0px -20% 0px" };

  return (
    <div className="lg:grid flex flex-col sm:flex-row lg:grid-cols-2 gap-2 sm:gap-6 lg:gap-12 xl:gap-24">
      {/* ----- ----- card text ----- ----- */}
      <motion.div
        variants={slideVariants}
        initial="hiddenLeft"
        whileInView="visible"
        viewport={viewportConfig}
        className={`relative ps-0 sm:ps-6 pt-0 sm:pt-6 p-6 md:p-10 md:pt-10 md:ps-10 max-w-2xl w-full z-10 ${align ? "order-2 lg:order-1" : "order-2 lg:order-2"}`}
      >
        <div className="absolute -left-4 w-9 h-9 bg-[#232323] rounded-full hidden lg:flex items-center justify-center border border-white/10 ">
          <div className="w-3 h-3 bg-(--primary-color) rounded-full shadow-[0_0_10px_#c1f17e]" />
        </div>
        <h3 className="text-2xl sm:text-4xl font-medium mb-3">{title}</h3>
        <p className="text-base sm:text-lg font-medium mb-6">{description}</p>
        <p className="text-base sm:text-lg">{subtext}</p>
      </motion.div>

      {/* ----- ----- icon ----- ----- */}
      <motion.div
        variants={slideVariants}
        initial="hiddenRight"
        whileInView="visible"
        viewport={viewportConfig}
        className={`flex items-center justify-start sm:justify-center ${align ? "order-1 lg:order-2" : "order-1 lg:order-1"}`}
      >
        <img src={`./images/${icon}.png`} alt={title} className="object-fit w-16 h-16 sm:w-32 sm:h-32 lg:w-64 lg:h-64" />
      </motion.div>
    </div>
  );
};

export default TimeLineRowServiceCards;
