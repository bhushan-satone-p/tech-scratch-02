import { useRef, useEffect } from "react";
import {
  motion,
  useTransform,
  useInView,
  animate,
  useMotionValue,
} from "framer-motion";

const CounterCard = ({ title, endValue, unit, decimals = 0 }) => {
  const ref = useRef(null);

  // ----- ----- check if the card is in view (trigger once)
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // ----- ----- motion value to hold the raw number
  const count = useMotionValue(0);

  // ----- ------ transform the raw number into a formatted string (handless decimals)
  const rounded = useTransform(count, (latest) => latest.toFixed(decimals));

  useEffect(() => {
    if (isInView) {
      // ----- animate from 0 to endValue when in view
      const controls = animate(count, endValue, {
        duration: 2,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, count, endValue]);

  return (
    <>
      <motion.div
        ref={ref}
        className="text-center bg-white/5 py-12 sm:py-24 rounded-4xl relative"
      >
        <h6 className="text-2xl mb-2">{title}</h6>
        <div className="text-5xl sm:text-7xl text-(--primary-color)">
          <motion.span>{rounded}</motion.span>
          {unit}
        </div>
        {endValue === 20 && (
          <div className="absolute bottom-0">
            <img
              src="./images/svg/expert-developers-bg.svg"
              alt="expert-developers-bg"
            />
          </div>
        )}
      </motion.div>
    </>
  );
};

export default CounterCard;
