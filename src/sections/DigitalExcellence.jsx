import { FaArrowRight } from "react-icons/fa6";
import DigitalExcellenceCard from "../components/DigitalExcellenceCard";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const DigitalExcellence = ({ data }) => {
  const navigate = useNavigate();

  return (
    <section className="container mx-auto py-12 min-h-screen relative">
      <div className="min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-start">
          {/* ----- ----- left side ----- ----- */}
          <div className="lg:sticky flex justify-center flex-col lg:top-64 z-10">
            <motion.h2
              className="text-4xl sm:text-6xl mb-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            >
              Digital excellence <br className="sm:block hidden" /> engine, a
              cutting edge
              <span className="text-(--primary-color)"> platform</span>
            </motion.h2>
            <p className="text-2xl text-(--text-color) mb-12">
              Drive innovation and digital transformation with advanced
              technology solutions and smart systems designed for efficiency.
            </p>
            <motion.button
              whileHover="hovered"
              whileTap={{ scale: 0.95 }}
              className="bg-(--primary-color) p-3 rounded-xl text-black cursor-pointer capitalize w-fit flex items-center gap-1.5 font-semibold"
              onClick={() => navigate("/service")}
            >
              Learn More
              <motion.span
                variants={{ hovered: { x: 8 } }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <FaArrowRight />
              </motion.span>
            </motion.button>
          </div>

          <img
            src="./images/digital-excellence-bg.png"
            alt="digital-excellence-bg"
            className="absolute top-1/2 left-1/2 -translate-1/2  2xl:top-1/2 2xl:-translate-y-1/2 w-full h-full"
          />

          {/* ----- ----- right side ----- ----- */}
          <div className="mt-8 lg:mt-0 space-y-8 relative z-10">
            {data.map((feature, idx) => (
              <DigitalExcellenceCard key={idx} index={idx} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalExcellence;
