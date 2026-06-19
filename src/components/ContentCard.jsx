import { motion } from "framer-motion";

const ContentCard = ({ point, isMobile }) => {
  return (
    <motion.div
      className="flex items-center justify-center text-center h-52"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: isMobile ? 0 : 1, y: isMobile ? 8 : 0 }}
      transition={{
        duration: 0.4,
        ease: [0.215, 0.61, 0.355, 1.0], 
      }}
    >
      {/* Fallback support for both key naming schemas (point.desc or point.description) */}
      <p className="text-sm sm:text-base text-[#797979] font-normal leading-relaxed">
        {point.desc}
      </p>
    </motion.div>
  );
};

export default ContentCard;