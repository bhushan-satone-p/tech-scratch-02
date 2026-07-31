import { useInView, motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Arcs from "../components/Arcs";

const TechEmpowerment = ({ data }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();
  const spring = { type: "spring", stiffness: 200, damping: 22, delay: 3 };

  return (
    <section
      ref={ref}
      className="flex flex-col items-center relative w-full justify-center py-12 xs:h-screen px-6 sm:px-0"
    >
      <div className="text-center">
        <motion.h2
          className="text-3xl sm:text-5xl mb-2"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          Tech Empowerment
        </motion.h2>
        <p className="text-white text-base font-light">
          Drive innovation and digital transformation with advanced technology <br className='lg:block hidden' /> 
          solutions and smart systems designed for efficiency.
        </p>
      </div>

      <div className="lg:hidden block mt-8">
        <img
          src="./images/tech-empowerment-main-img.png"
          alt="tech-empowerment-mani-img"
          className="w-full"
        />
      </div>

      {/* ----- ----- scene container ----- ----- */}
      <div className="relative w-full lg:flex flex-col-reverse xs:flex-1 items-center hidden">
        {/* ----- arc ----- */}
        <Arcs />

        {/* ----- service items ----- */}
        {data.map((s, idx) => {
          const desktopFlexDir =
            idx === 2
              ? "xl:flex-col-reverse flex-col"
              : s.dir === "left"
                ? "xl:flex-row-reverse flex-col"
                : "xl:flex-row flex-col";

          return (
            <motion.div
              key={s.label}
              className={`absolute icon_Images flex items-center z-30 ${s.gridClass || ""} ${desktopFlexDir}`}
              style={{
                gap: s.dir === "top" ? 8 : 10,
              }}
              initial={shouldReduceMotion ? s.animate : s.initial}
              animate={inView ? s.animate : s.initial}
              transition={{ ...spring, delay: s.delay }}
            >
              <img
                src={`./images/svg/${s.icon}.svg`}
                alt={s.label}
                className="w-24 h-24 xs:block hidden"
              />

              <span className="text-xl font-medium icon-label hidden lg:block">
                {s.label}
              </span>
            </motion.div>
          );
        })}

        {/* ----- platform stages ----- */}
        <div className="flex justify-center items-center w-120 h-96 absolute top-120">
          <img src="./images/stairs.png" alt="stairs" className="w-full" />
        </div>

        <div className='absolute -bottom-14'>
          <img src="./images/tech-empowerment-bg.png" alt="" />
        </div>

        {/* ----- robot ----- */}
        <motion.div
          className=" flex items-center justify-center w-64 relative -top-38"
          initial={{ opacity: 0, y: 180 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 22,
            delay: 2,
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className=" object-cover overflow-y-hidden"
          >
            <source src="./videos/robot.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
    </section>
  );
};

export default TechEmpowerment;
