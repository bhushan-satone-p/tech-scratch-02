import { motion } from "framer-motion";

const Arcs = () => {
  const arcs = [
    // --- --- --- inner arc (radius: 420)
    { d: "M 120 640 A 420 420 0 0 1 940 640", length: 1450, delay: 0.6 },

    // --- --- --- outer arc (radius: 545 — 125px spacing)
    { d: "M -5 640 A 545 545 0 0 1 1065 640", length: 1870, delay: 0.8 },
  ];

  return (
    <svg
      viewBox="0 0 1060 700"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 -mt-12 xs:block hidden"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="techGradient" xl="0%" y1="0%" x2="100%" y2="0%">
          {/* ----- start of the line semi faint clean neutral tone ----- */}
          <stop offset="0%" stopColor="#a3a3a3" stopOpacity="0.8" />
          {/* ----- middle fo the line brightest and most visible part ----- */}
          <stop offset="50%" stopColor="#a3a3a3" stopOpacity="0.6" />
          {/* ----- last part of the line gradually becomes faint and completely transparent ----- */}
          <stop offset="90%" stopColor="#a3a3a3" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#a3a3a3" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {arcs.map((arc, idx) => (
        <motion.path
          className="absolute"
          key={idx}
          d={arc.d}
          fill="none"
          stroke="url(#techGradient)"
          strokeWidth="1.5"
          strokeDasharray={arc.length}
          initial={{ strokeDashoffset: arc.length }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 1.8,
            delay: arc.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
};

export default Arcs;
