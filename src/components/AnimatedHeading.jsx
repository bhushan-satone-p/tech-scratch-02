import { motion } from "framer-motion";

const AnimatedHeading = ({ textChunks, className, duration = 1.4 }) => {
  return (
    <motion.h2
      className={`text-3xl sm:text-5xl ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: duration, ease: "easeOut" }}
    >
      {textChunks?.map((chunk, idx) => {
        if (chunk?.br) {
          return (
            <br key={idx} className={chunk?.className || "hidden md:block"} />
          );
        }

        if (chunk?.highlight) {
          return (
            <span
              key={idx}
              className={chunk?.className || "text-(--primary-color)"}
            >
              {chunk?.text}
            </span>
          );
        }

        return <span key={idx}>{chunk?.text}</span>;
      })}
    </motion.h2>
  );
};

export default AnimatedHeading;
