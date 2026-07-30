import { useTransform, motion } from "framer-motion";

const InnovationFuelingCard = ({ card, idx, progress, isMobileOrTablet }) => {
  const dist = Math.abs(idx - 2);
  const moveStart = 0.35 + dist * 0.08;
  const moveEnd = moveStart + 0.2;

  const finalRotate = [-12, -6, 0, 6, 12];
  const finalX = [-520, -260, 0, 260, 520];
  const finalY = [60, 20, 10, 20, 60];

  // ----- Desktop transforms
  const desktopOpacity = useTransform(progress, [0, 0.05], [0, 1]);
  const desktopX = useTransform(
    progress,
    [moveStart, moveEnd],
    [0, finalX[idx]],
  );
  const desktopY = useTransform(
    progress,
    [moveStart, moveEnd],
    [0, finalY[idx]],
  );
  const desktopRotate = useTransform(
    progress,
    [moveStart, moveEnd],
    [0, finalRotate[idx]],
  );

  const zIndex = idx === 2 ? 20 : 10 - dist;

  return (
    <motion.div
      className="p-6 rounded-xl bg-white/50 border border-[#6f8b49]"
      style={{
        // ----- toggle positioning styles between absolute stack (desktop) and clean grid cell (mobile)
        position: isMobileOrTablet ? "relative" : "absolute",
        x: isMobileOrTablet ? 0 : desktopX,
        y: isMobileOrTablet ? 0 : desktopY,
        rotate: isMobileOrTablet ? 0 : desktopRotate,
        opacity: isMobileOrTablet ? 1 : desktopOpacity,
        zIndex: isMobileOrTablet ? 1 : zIndex,
        transformOrigin: "bottom center",
        width: isMobileOrTablet ? "auto" : "240px",
        minHeight: isMobileOrTablet ? 'auto' : "280px",
        background:
          "linear-gradient(160deg, #1c2320 0%, #141918 55%, #0f1210 100%)",
        boxShadow:
          "0 12px 48px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      }}
    >
      <h3 className="text-lg sm:text-xl font-semibold mb-4">{card.label}</h3>
      <p className="text-base font-light">{card.desc}</p>
    </motion.div>
  );
};

export default InnovationFuelingCard;
