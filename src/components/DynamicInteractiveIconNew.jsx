import { motion } from "framer-motion";

const DynamicInteractiveIconNew = ({ isActivated, isLast, pin }) => {
  // Safe helper to format dimensions properly
  const formatValue = (val) =>
    typeof val === "number" ? `${val}px` : val;

  const positionStyles = {
    top: formatValue(pin?.top),
    ...(isLast && pin?.right
      ? { right: formatValue(pin.right) }
      : { left: formatValue(pin.left) }),
  };

  return (
    <div
      className="absolute flex flex-col items-center justify-end z-40"
      style={{
        ...positionStyles,
        transform: "translate(-50%, 0)",
      }}
    >
      <motion.div
        className="flex flex-col items-center justify-end relative"
        initial={{ opacity: 0 }}
        animate={isActivated ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.2, delay: pin?.delay || 0 }}
      >
        {/* Floating badge */}
        <motion.div
          className="relative z-50 group pointer-events-auto"
          initial={{ y: -6, scale: 0.6 }}
          animate={
            isActivated
              ? { y: -(pin?.rodHeight || 40), scale: 1 }
              : { y: -6, scale: 0.6 }
          }
          transition={{
            duration: 1.4,
            ease: [0.25, 1, 0.5, 1],
            delay: pin?.delay || 0,
          }}
          style={{ willChange: "transform" }}
        >
          <img
            src={`./images/${pin?.icon}.png`}
            alt={pin?.name || "node"}
            className="w-18 h-18 transition-opacity duration-300 opacity-100 group-hover:opacity-0"
          />
          <img
            src={`./images/${pin?.original}.png`}
            alt={pin?.name || "node"}
            className="w-18 h-18 absolute top-0 left-0 transition-all bg-black duration-300 opacity-0 group-hover:opacity-100"
          />
        </motion.div>

        {/* Laser line SVG */}
        <svg
          width="133"
          height="395"
          viewBox="0 0 133 395"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-1 origin-bottom z-10"
        >
          <circle cx="65.0176" cy="386.125" r="6" fill="#c1f17e" />
          <motion.line
            x1="65.6809"
            y1="378.163"
            x2="65.6809"
            y2="200.362"
            stroke="url(#paint0_linear_1172_7718)"
            strokeWidth="1.32689"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isActivated ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.25, 1, 0.5, 1],
              delay: pin?.delay || 0,
            }}
          />

          <defs>
            <linearGradient
              id="paint0_linear_1172_7718"
              x1="65.0175"
              y1="254.763"
              x2="64.0175"
              y2="254.763"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#c1f17e" />
              <stop offset="0.528846" stopColor="#99d98c" />
              <stop offset="1" stopColor="#d9ed92" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
};

export default DynamicInteractiveIconNew;