import { useState, useRef, useEffect, useMemo } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import AnimatedHeading from "../components/AnimatedHeading";

const DigitalSuccessStories = ({ data }) => {
  const [current, setCurrent] = useState(data.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);
  // ----- track dynamic card width state
  const [dynamicCardWidth, setDynamicCardWidth] = useState(680);
  const gap = 20;

  // ----- create the looped array (triple it to ensure smooth scrolling in both directions)
  const extendedData = useMemo(() => [...data, ...data, ...data], [data]);

  useEffect(() => {
    const calculateOffset = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const windowWidth = window.innerWidth;

        // ----- dynamic card width evaluation mirroring your custom and core tailwind breakpoints
        let currentCardWidth = 680;

        if (windowWidth < 340) {
          currentCardWidth = windowWidth - 32;
        } else if (windowWidth < 480) {
          currentCardWidth = 320;
        } else if (windowWidth < 640) {
          currentCardWidth = 420;
        } else if (windowWidth < 768) {
          currentCardWidth = 560;
        } else if (windowWidth < 1024) {
          currentCardWidth = 640;
        }

        setDynamicCardWidth(currentCardWidth);
        const totalCardWidth = currentCardWidth + gap;
        // ----- center the card based on the current index
        const centerOffset =
          containerWidth / 2 - totalCardWidth / 2 - current * totalCardWidth;
        setOffset(centerOffset);
      }
    };
    calculateOffset();
    window.addEventListener("resize", calculateOffset);
    return () => window.removeEventListener("resize", calculateOffset);
  }, [current, data.length]);

  // ----- ----- handle the silent jump to keep the loop infinite
  const handleAnimationComplete = () => {
    if (current >= data.length * 2) {
      setIsTransitioning(false); // ----- disable animation
      setCurrent(current - data.length);
    } else if (current < data.length) {
      setIsTransitioning(false); // ----- disable animation
      setCurrent(current + data.length);
    }
  };

  // ----- reenable transitions after the silent jump
  useEffect(() => {
    if (!isTransitioning) {
      // ----- small timeout to allow the state to update without animation
      setTimeout(() => setIsTransitioning(true), 50);
    }
  }, [isTransitioning]);

  const handlePrev = () => {
    if (isTransitioning) setCurrent((prev) => prev - 1);
  };

  const handleNext = () => {
    if (isTransitioning) setCurrent((prev) => prev + 1);
  };

  const headingTwo = [
    { text: "Focused On Meaningful" },
    { br: true, className: "md:block hidden" },
    { text: " Digital Excellence" },
  ];

  return (
    <section className="py-12 w-full flex flex-col items-center overflow-hidden px-6 sm:px-0">
      {/* <h2 className="text-3xl sm:text-5xl text-center mb-16">Digitals success stories</h2> */}
      <AnimatedHeading textChunks={headingTwo} className="text-center mb-4" />
      <p className="text-center text-base font-light mb-12">
        Delivering innovative technology solutions that strengthen business
        performance, <br className="md:block hidden" />
        inspire growth, and create lasting digital value consistently.
      </p>
      {/* ----- ----- avatars ----- ----- */}
      {/* <div className="flex gap-5 items-center justify-center px-6 sm:px-0">
        {data.map((profile, index) => {
          const isActive = current % data.length === index;
          return (
            <button
              key={index}
              onClick={() => setCurrent(index + data.length)}
              className={`cursor-pointer rounded-full transition-all duration-500 ease-in-out relative ${isActive ? "shadow-[0_0_24px_12px_rgba(180,210,100,0.35)]" : "bg-transparent"}`}
            >
              <div className={`${isActive ? "w-24 h-24" : "w-14 h-14"}`}>
                <img
                  src={`./images/${profile?.icon}.png`}
                  alt={profile?.name}
                  className="w-full h-full"
                />
              </div>
            </button>
          );
        })}
      </div> */}

      {/* ----- ----- cards ----- ----- */}
      <div
        ref={containerRef}
        className="w-full overflow-visible relative mt-12 mx-auto flex items-center"
      >
        <motion.div
          className="flex gap-5"
          animate={{ x: offset }}
          transition={
            isTransitioning
              ? { type: "spring", stiffness: 100, damping: 20, mass: 1 }
              : { duration: 0 }
          }
          onAnimationComplete={handleAnimationComplete}
        >
          {extendedData?.map((card, index) => (
            <div
              key={index}
              style={{
                minWidth: `${dynamicCardWidth}px`,
                maxWidth: `${dynamicCardWidth}px`,
              }}
              className={`relative p-6 sm:p-10 rounded-2xl backdrop-blur-xl transition-all duration-500 ease-out bg-[#1f2b1c] ${current === index ? "opacity-100 scale-100" : "opacity-45 scale-[0.9] blur-[2px]"}`}
            >
              <div className="mb-12 sm:mb-16 text-lg sm:text-xl font-semibold">
                {card.name}
              </div>
              <p className="text-base font-light text-[#f5f5f5]">
                {card.quote}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center gap-7 mt-16">
        <button
          onClick={handlePrev}
          className="bg-[#191919] h-16 w-16 rounded-full flex items-center  justify-center cursor-pointer"
        >
          <FaArrowLeft />
        </button>
        <button
          onClick={handleNext}
          className="bg-[#191919] h-16 w-16 rounded-full flex items-center justify-center cursor-pointer"
        >
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
};

export default DigitalSuccessStories;
