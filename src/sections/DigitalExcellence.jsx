import DigitalExcellenceCard from "../components/DigitalExcellenceCard";
import { motion } from "framer-motion";

const DigitalExcellence = ({ data }) => {
  return (
      <section className="max-w-326 mx-auto py-12 pt-16 min-h-screen relative px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
        <div className="min-h-screen">
          <img
            src="./images/digital-excellence-bg.png"
            alt="digital-excellence-bg"
            className="absolute top-1/2 left-1/2 -translate-1/2  2xl:top-1/2 2xl:-translate-y-1/2 w-full h-full"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-stretch">
            <div className='relative h-auto'>
              {/* ----- ----- left side ----- ----- */}
              <div className="lg:sticky lg:top-1/2 flex justify-center items-center flex-col z-10">
                <motion.h2
                  className="text-3xl sm:text-5xl mb-6"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                >
                  Digital excellence <br className="sm:block hidden" /> Engine, a
                  Cutting Edge Platform
                </motion.h2>
                <p className="text-base font-light text-white mb-12">
                  Drive innovation and tech-driven transformation with advanced
                  technology solutions and smart systems designed for efficiency,
                  scalability, reliability, enhanced performance, and sustainable
                  business growth.
                </p>
              </div>
            </div>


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
