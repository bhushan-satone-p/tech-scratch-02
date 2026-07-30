import { useState, useEffect, useRef } from "react";
import AnimatedHeading from "../components/AnimatedHeading";

const Technologies = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(4);
  const sceneRef = useRef(null);
  const nodeRefs = useRef([]);

  // ----- ----- lifecycle for lines and autoplay ----- ----- //
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % data.length);
    }, 3000);
    return () => {
      clearInterval(timer);
    };
    // eslint-disable-next-line
  }, []);

  const activeTech = data[activeIndex];

  const headingTwo = [
    { text: "Unified tools empowering" },
    { br: true, className: "md:block hidden" },
    { text: "smart platforms" },
  ];

  return (
    <section className="max-w-360 py-12 mx-auto px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
      <div className="flex items-center justify-center relative lg:h-screen">
        <div ref={sceneRef} className="relative w-full">
          {/* ----- ----- center content ----- ----- */}
          <div className="relative flex items-center justify-center flex-col text-center">
            {/* <h2 className="text-3xl sm:text-5xl mb-8 sm:mb-14">
              Unified tools empowering <br /> smart platforms
            </h2> */}
            <AnimatedHeading
              textChunks={headingTwo}
              className="mb-8 sm:mb-14"
            />
            <div
              className="text-5xl sm:text-7xl font-medium uppercase bg-linear-to-b from-gray-400 to-transparent bg-clip-text text-transparent tracking-tighter
            "
            >
              {activeTech.label}
            </div>
            <p className="w-72 sm:w-96 text-base font-light text-[#d4d4d4]">
              {activeTech.desc}
            </p>
          </div>

          {/* ----- ----- tech node icons ----- ----- */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(80px,1fr))] justify-center justify-items-center gap-4 w-full max-w-md mx-auto mt-6 sm:mt-10 lg:contents lg:mt-0 py-6">
            {data?.map((tech, index) => (
              <button
                key={index}
                ref={(el) => (nodeRefs.current[index] = el)}
                onClick={() => setActiveIndex(index)}
                /* Checks screen width purely with CSS-friendly state or matching media queries */
                style={
                  typeof window !== "undefined" && window.innerWidth >= 1024
                    ? { ...tech.pos }
                    : {}
                }
                className={`relative group lg:absolute shrink-0 w-18 h-18 sm:w-24 sm:h-24 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${index === activeIndex ? "border-(--primary-color) shadow-[0_0_24px_rgba(180,255,160,0.35)] scale-105 sm:scale-110 bg-[radial-gradient(circle,#c1f17e_6%,transparent_100%)]" : "border-white/40 hover:border-(--primary-color) cursor-pointer hover:bg-[radial-gradient(circle,#c1f17e_6%,transparent_100%)]"}`}
              >
                <img
                  src={`./images/svg/${tech?.icon}.svg`}
                  alt={tech?.label}
                  className="w-8 sm:w-10 pointer-events-none transition-opacity duration-300 opacity-100 group-hover:opacity-0"
                />
                <img
                  src={`./images/${tech?.original}.png`}
                  alt={tech?.label}
                  className="w-8 sm:w-10 pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
