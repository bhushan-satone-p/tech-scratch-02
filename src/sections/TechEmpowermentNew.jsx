import { useInView, motion, useReducedMotion } from "framer-motion";
import Arcs from "../components/Arcs";
import { useState, useRef } from "react";

const TechEmpowermentNew = ({ data = [] }) => {
  const [activeNode, setActiveNode] = useState(null);
  const ref = useRef(null);
  // --- --- --- triggers once the bottom graphic/video container comes into view
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();
  const spring = { type: "spring", stiffness: 200, damping: 22, delay: 3 };

  return (
    <section className="relative max-w-326 mx-auto h-auto overflow-hidden py-12">
      {/* Header Section */}
      <div className="relative z-20 text-center pt-8">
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
          Drive innovation and digital transformation with advanced technology{" "}
          <br className="lg:block hidden" />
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

      {/* Main Orbital Diagram Wrapper */}
      <div className="relative w-full h-auto lg:h-155 my-auto lg:flex flex-col hidden items-center justify-center">
        {/* --- Orbital Layout --- */}
        <div className="hidden lg:block relative w-full h-full">
          <Arcs />

          {/* --- Tech Nodes --- */}
          {data.map((node, idx) => {
            const Icon = node.icon;
            const isHovered = activeNode === node.id;
            const desktopFlexDir =
              idx === 2
                ? "xl:flex-col-reverse flex-col"
                : node.dir === "left"
                  ? "xl:flex-row-reverse flex-col"
                  : "xl:flex-row flex-col";

            return (
              <motion.div
                key={node.id}
                className={`absolute ${node.desktopPos} ${desktopFlexDir} z-20 flex items-center group cursor-pointer transition-transform duration-300`}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                initial={shouldReduceMotion ? node.animate : node.initial}
                animate={inView ? node.animate : node.initial}
                transition={{ ...spring, delay: node.delay }}
              >
                {/* Node Label */}
                <span
                  className={`absolute ${node.labelPos} text-xl font-medium whitespace-nowrap transition-colors duration-300 ${
                    isHovered ? "text-(--primary-color)" : "text-white"
                  }`}
                >
                  {node.label}
                </span>

                {/* Glowing Circular Icon Badge */}
                <div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-[#0d1217] border transition-all duration-300 ${
                    isHovered
                      ? "border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.5)] scale-110"
                      : "border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                  }`}
                >
                  {/* <div className="absolute inset-1 rounded-full border border-emerald-500/20 pointer-events-none flex items-center justify-center p-4" /> */}
                  {/* {Icon && (
                    <Icon
                      className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-300 ${
                        isHovered ? "text-emerald-300" : "text-emerald-400/90"
                      }`}
                      strokeWidth={1.75}
                    />
                  )} */}
                  <img
                    src={`./images/${node.icon}.png`}
                    alt={node.label}
                    className="w-8"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* --- Center Mascot & Platform Asset --- */}
        <div
          ref={ref}
          className="absolute bottom-0 2xl:-bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center justify-end pointer-events-none w-full max-w-lg"
        >
          {/* Animated Robot Video Wrapper */}
          <motion.div
            className="relative z-20 flex items-center justify-center w-56 sm:w-64 -mb-10 sm:-mb-14"
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }
            }
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 20,
              delay: 0.4,
            }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-auto object-contain mix-blend-screen"
            >
              <source src="./videos/robot.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>

          {/* Stairs Base Image */}
          <div className="relative z-10 w-72 sm:w-80 flex flex-col items-center justify-end">
            <img
              src="./images/stairs.png"
              alt="Platform Stairs"
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechEmpowermentNew;
