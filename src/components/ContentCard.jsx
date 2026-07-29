import { motion } from "framer-motion";

const ContentCard = ({ point, isMobile }) => {
  return (
    <motion.div
      className="flex flex-col items-start text-left justify-start gap-2"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: isMobile ? 0 : 1, y: isMobile ? 0 : 0 }}
      transition={{
        duration: 0.4,
        ease: [0.215, 0.61, 0.355, 1.0],
      }}
    >
      {/* Title / Label */}
      {/* <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-wide">
        {point.label}
      </h3> */}

      {/* Description */}
      <p className="text-base sm:text-lg text-white font-normal leading-relaxed max-w-xs">
        {point.desc}
      </p>
    </motion.div>
  );
};

export default ContentCard;