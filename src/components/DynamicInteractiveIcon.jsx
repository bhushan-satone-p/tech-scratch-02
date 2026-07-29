import { motion } from "framer-motion";

const DynamicInteractiveIcon = ({ isActivated, isLast, pin }) => {
  return (
    <div
      className="absolute xl:flex flex-col items-center justify-end hidden z-30"
      style={{
        left: isLast ? undefined : pin.left,
        right: isLast ? pin.right : undefined,
        top: pin.top,
        transform: "translate(-60%, 0)",
      }}
    >
      {/* ----- hiding elements completely until 25% intersection triggers animation ----- */}
      <motion.div
        className="flex flex-col items-center justify-end relative"
        initial={{ opacity: 0 }}
        animate={isActivated ? { opacity: 1 } : {}}
        transition={{ duration: 0.2, delay: pin.delay }}
      >
        {/* ----- the floating technology bubble badge ----- */}
        <motion.div
          className="relative z-40 group point-events-auto"
          initial={{ y: -6, scale: 0.6 }}
          animate={isActivated ? { y: -pin.rodHeight, scale: 1 } : []}
          transition={{
            duration: 1.4,
            ease: [0.25, 1, 0.5, 1],
            delay: pin.delay,
          }}
          style={{ willChange: "transform" }}
        >
          <img
            src={`./images/${pin?.icon}.png`}
            alt={pin?.name}
            className="w-18 h-18 transition-opacity duration-300 opacity-100 group-hover:opacity-0"
          />
          <img
            src={`./images/${pin?.original}.png`}
            alt={pin?.name}
            className="w-18 h-18 absolute top-0 left-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
          />
        </motion.div>

        {/* ----- vertical connecting light rod ----- */}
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
            y1="378.163" // Set start coordinates from the baseline dot anchor...
            x2="65.6809"
            y2="200.362" // ...running upward toward the floating text position
            stroke="url(#paint0_linear_1172_7718)"
            strokeWidth="1.32689"
            strokeLinecap="round"
            initial={{ pathLength: 0 }} // Starts completely un-drawn
            animate={isActivated ? { pathLength: 1 } : {}} // Traces upwards like a laser thread
            transition={{
              duration: 1.4,
              ease: [0.25, 1, 0.5, 1],
              delay: pin.delay,
            }}
          />

          <defs>
            <filter
              id="filter0_f_1172_7718"
              x="17.2496"
              y="17.2496"
              width="98.1898"
              height="98.1898"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="2.65378"
                result="effect1_foregroundBlur_1172_7718"
              />
            </filter>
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

export default DynamicInteractiveIcon;
