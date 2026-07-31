import { useRef } from "react";
import { useInView, motion } from "framer-motion";

const GlowEffectLine = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      className="py-12 max-w-326 mx-auto relative w-full h-100 lg:h-160 flex flex-col items-center justify-center px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0"
      ref={sectionRef}
    >
      {/* ----- top glow bar ----- */}
      <div className="absolute top-0 z-20 w-full sm:w-[60%]">
        <img src="./images/svg/glow-effect.svg" alt="" className='' />
      </div>

      {/* ----- glow effect line ----- */}
      <motion.svg
        viewBox="0 0 891 805"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute w-[38%] top-[2%] sm:block hidden"
      >
        <motion.path
          d="M0.0131836 0.5C282.778 8.07396 1057.63 237.938 857.428 316.085C759.014 354.5 -912.01 480.122 718.778 804.5"
          stroke="url(#paint0_linear_1014_227)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ delay: 0.5, duration: 2.5, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient
            id="paint0_linear_1014_227"
            x1="421.513"
            y1="177"
            x2="421.513"
            y2="838"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#7c8753" stopOpacity="0.8" />
            <stop offset="1" stopColor="#d9ed92" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* ----- robot stage ----- */}
      <div className="absolute top-[%] w-full h-full overflow-hidden z-30">
        <div className="relative w-full h-full">
          {/* ----- ----- */}
          <motion.div
            className="absolute z-40"
            style={{
              top: "14%",
              left: "50%",
              x: "-50%",
              width: 280,
              height: 330,
            }}
            initial={{ y: -340, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 1.4, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="object cover overflow-y-hidden"
            >
              <source src="./videos/robot.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GlowEffectLine;
