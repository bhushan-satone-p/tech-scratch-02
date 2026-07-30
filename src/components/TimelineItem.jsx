import { useTransform, motion } from "framer-motion";

const TimelineItem = ({ data, item, index, springValue }) => {
  const isFirst = index === 0;

  // ----- calculate exact activation point
  const step = 1 / (data.length - 1);
  const activationPoint = index * step;

  const bgColor = useTransform(
    springValue,
    [activationPoint - 0.02, activationPoint],
    isFirst ? ["#c1f17e", "#c1f17e"] : ["#1a1a1a", "#c1f17e"],
  );

  const shadow = useTransform(
    springValue,
    [activationPoint - 0.02, activationPoint],
    isFirst
      ? [
          "0px 0px 20px 8px rgba(173, 255, 47, 0.6)",
          "0px 0px 20px 8px rgba(173, 255, 47, 0.6)",
        ]
      : ["0px 0px 0px rgba(173, 255, 47, 0)", "0px 0px 20px 8px rgba(173, 255, 47, 0.6)"],
  );

  const border = useTransform(
    springValue,
    [activationPoint - 0.02, activationPoint],
    isFirst ? ["#c1f17e", "#c1f17e"] : ["#333", "#c1f17e"],
  );

  const textColor= useTransform(
    springValue, [activationPoint - 0.02, activationPoint], isFirst ? ['#000', '#000'] : ['#ffffff33', '#000'],
  );

  const { number, title, description, icon } = item;

  return (
    <div className="relative flex flex-row items-center md:justify-between w-full">
      {/* ----- ----- icon section ----- ----- */}
      <div className="hidden md:flex w-[42%] justify-center">
        <img src={`./images/svg/${icon}.svg`} alt={title} className="" />
      </div>

      {/* ----- ----- node section ----- ----- */}
      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-30">
        <motion.div
          style={{
            backgroundColor: bgColor,
            boxShadow: shadow,
            borderColor: border,
            color: textColor,
          }}
          className="w-10 h-10 rounded-full flex items-center justify-center"
        >
          {number}
        </motion.div>
      </div>

      {/* ----- ----- content section ----- ----- */}
      <div className="w-full md:w-[42%] pl-20 md:pl-0 text-left">
        <div className="md:hidden w-36 h-36 mb-2">
          <img src={`./images/svg/${icon}.svg`} alt={title} className="w-full h-full" />
        </div>
        <h3 className="text-lg sm:text-xl font-semibold mb-4">{title}</h3>
        <p className="text-base font-light max-w-sm">{description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;
