import { motion } from "framer-motion";

const DigitalExcellenceCard = ({ title, desc, icon, index }) => {
  // ----- staggering items based on index odd items move right, even move left on desktop
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -200 : 200 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 2, delay: index * 0.1 }}
      className={`flex flex-col md:flex-row items-start md:items-center gap-4 xl:gap-20 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
    >
      <div className="flex-1 order-2 md:order-0">
        <h3 className="text-lg sm:text-xl font-semibold text-white mb-6 xl:mb-14">{title}</h3>
        <p className="text-white text-base sm:text-lg">{desc}</p>
      </div>

      <motion.div whileHover={{ scale: 1.05, rotate: 2 }} className="shrink-0 order-1 md:order-0">
        <img src={`./images/svg/${icon}.svg`} alt={title} className="w-[72%] md:w-full" />
      </motion.div>
    </motion.div>
  );
};

export default DigitalExcellenceCard;
