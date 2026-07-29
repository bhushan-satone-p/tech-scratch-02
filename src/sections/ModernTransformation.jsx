import { useState, useEffect, useRef } from "react";
import ContentCard from "../components/ContentCard";
import AnimatedHeading from "../components/AnimatedHeading";

const ModernTransformation = ({ data }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [orbAngle, setOrbAngle] = useState(data[0].angle);
  const [pauseKey, setPauseKey] = useState(0);

  const orbAngleRef = useRef(data[0].angle);
  const currentIdxRef = useRef(0);
  const animRef = useRef(null);
  const timerRef = useRef(null);
  const Pause_Ms = 4500;
  const Travel_Ms = 4000;

  // ----- helpers -----
  const toXY = (angleDeg, r) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: Math.cos(rad) * r, y: Math.sin(rad) * r };
  };

  const easeInOut = (t) => {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  };

  const shortClockwiseDelta = (from, to) => {
    return (((to - from) % 360) + 360) % 360;
  };

  useEffect(() => {
    const startTravel = () => {
      setIsPaused(false);
      const fromAngle = orbAngleRef.current;
      const nextIdx = (currentIdxRef.current + 1) % data.length;
      const toAngle = data[nextIdx].angle;
      const delta = shortClockwiseDelta(fromAngle, toAngle);
      const start = performance.now();

      const tick = (now) => {
        const t = Math.min((now - start) / Travel_Ms, 1);
        const angle = fromAngle + delta * easeInOut(t);
        setOrbAngle(angle);

        if (t < 1) {
          animRef.current = requestAnimationFrame(tick);
        } else {
          orbAngleRef.current = toAngle;
          setOrbAngle(toAngle);
          currentIdxRef.current = nextIdx;
          setActiveIdx(nextIdx);
          setIsPaused(true);
          setPauseKey((k) => k + 1);
          timerRef.current = setTimeout(startTravel, Pause_Ms);
        }
      };
      animRef.current = requestAnimationFrame(tick);
    };

    timerRef.current = setTimeout(startTravel, Pause_Ms);
    return () => {
      cancelAnimationFrame(animRef.current);
      clearTimeout(timerRef.current);
    };
  }, [data.length]);

  const CX = 250;
  const CY = 290;
  const R_OUT = 280;
  const R_MID = 220;
  const R_IN = 160;
  const orbPos = toXY(orbAngle, R_OUT);
  const activePoint = data[activeIdx];

  // Labels radius placement
  const labelRadius = R_OUT + 30;

  const headingTwo = [{ text: "Catalysts Of Positive Change" }];

  return (
    <section className="max-w-360 py-12 mx-auto relative flex flex-col items-center select-none px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
      <div className="text-center mb-10 sm:mb-16">
        {/* <h2 className="text-3xl sm:text-5xl mb-3">
          Modern transformation with (website name)
        </h2> */}
        <AnimatedHeading textChunks={headingTwo} className="mb-3" />
        <p className="text-base sm:text-lg">
          Empowering enterprises through advanced tech solutions and{" "}
          <br className="hidden md:block" />
          systems built for innovation, scalability, and lasting growth.
        </p>
      </div>

      {/* ----- ----- orbital layout wrapper ----- ----- */}
      {/* On large displays, expand max-width limits to avoid clipping spacious descriptions */}
      <div className="mx-auto w-full max-w-125 lg:max-w-212 flex flex-col items-center justify-center relative sm:pb-10 lg:pb-20 px-4">
        {/* ----- ambient radial glow ----- */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at center, rgba(22, 163, 74, 0.11) 0%, transparent 70%)",
          }}
        />

        {/* ----- main layout track canvas ----- */}
        {/* We fix the direct core canvas constraints on large displays to preserve the 1:1 ring scaling */}
        <div className="flex items-center justify-center relative w-full lg:w-125 aspect-square">
          {/* ----- center video ----- */}
          <div className="absolute overflow-hidden flex items-center justify-center z-20 w-[60%] h-[60%] top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="object-cover min-h-full min-w-full"
            >
              <source src="./videos/robot.mp4" type="video/mp4" />
            </video>
          </div>

          <svg
            viewBox="0 0 500 500"
            width="100%"
            height="100%"
            style={{ display: "block", overflow: "visible", zIndex: 1 }}
            className="absolute top-0 left-0"
          >
            <defs>
              <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="5" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="rg1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6bcd57" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#99d98c" stopOpacity="0.3" />
              </radialGradient>
              <radialGradient id="rg2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6bcd57" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#99d98c" stopOpacity="0.1" />
              </radialGradient>
            </defs>

            {/* SVG Tracks */}
            <circle
              cx={CX}
              cy={CY}
              r={R_OUT}
              fill="rgba(74,222, 128, 0.025)"
              strokeWidth={1}
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_OUT}
              fill="none"
              stroke="rgba(74, 222, 128, 0.8)"
              strokeWidth={1}
              strokeDasharray="0"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_MID}
              fill="url(#rg1)"
              stroke="rgba(74, 222, 128, 0.13)"
              strokeWidth={1}
            />

            <circle
              cx={CX}
              cy={CY}
              r={R_MID + 12}
              fill="none"
              stroke="rgba(74, 222, 128, 0.06)"
              strokeWidth={1}
              strokeDasharray="4 20"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${CX} ${CY}`}
                to={`360 ${CX} ${CY}`}
                dur="22s"
                repeatCount="indefinite"
              />
            </circle>

            <circle
              cx={CX}
              cy={CY}
              r={R_IN}
              fill="url(#rg2)"
              stroke="rgba(74, 222, 128, 0.2)"
              strokeWidth={1}
            />

            <circle
              cx={CX}
              cy={CY}
              r={R_IN - 8}
              fill="none"
              stroke="rgba(74, 222, 128, 0.06)"
              strokeWidth={1}
              strokeDasharray="3.14"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${CX} ${CY}`}
                to={`-360 ${CX} ${CY}`}
                dur="30s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Node Dots */}
            {data.map((pt, idx) => {
              const p = toXY(pt.angle, R_OUT);
              const isAct = activeIdx === idx && isPaused;
              return (
                <g key={idx}>
                  {isAct && (
                    <circle
                      cx={CX + p.x}
                      cy={CY + p.y}
                      r={18}
                      fill="rgba(74, 222, 128, 0.08)"
                      stroke="rgba(74, 222, 128, 0.35)"
                      strokeWidth={1}
                    >
                      <animate
                        attributeName="r"
                        values="9;16;9"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.7; 0.1;0.7"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                  <circle
                    cx={CX + p.x}
                    cy={CY + p.y}
                    r={isAct ? 5.5 : 3.5}
                    fill={isAct ? "#4ade80" : "#d9d9d9"}
                    filter={isAct ? "url(#glow)" : undefined}
                  />
                </g>
              );
            })}

            {/* Static Labels */}
            {data.map((pt, idx) => {
              const p = toXY(pt.angle, labelRadius);
              const isAct = activeIdx === idx;
              const a = ((pt.angle % 360) + 360) % 360;
              let anchor = "middle";
              if (a >= 10 && a <= 170) anchor = "start";
              if (a >= 190 && a <= 350) anchor = "end";

              return (
                <text
                  key={pt.id + "-lbl"}
                  x={CX + p.x}
                  y={CY + p.y + 5}
                  textAnchor={anchor}
                  fontWeight={700}
                  fill={isAct ? "#4ade80" : "#fff"}
                  style={{ transition: "fill 0.5s ease" }}
                  className="text-lg sm:text-xl select-none pointer-events-none"
                >
                  {pt.label}
                </text>
              );
            })}

            {/* Traveling Orbit Orb */}
            <circle
              cx={CX + orbPos.x}
              cy={CY + orbPos.y}
              r={isPaused ? 16 : 10}
              fill="rgba(74, 222, 128,0.1)"
              filter="url(#glow)"
            />
            <circle
              cx={CX + orbPos.x}
              cy={CY + orbPos.y}
              r={isPaused ? 7 : 5}
              fill="#4ade80"
              filter="url(#glow)"
            >
              {isPaused && (
                <>
                  <animate
                    attributeName="r"
                    values="6;10;6"
                    dur="1.6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0.4;1"
                    dur="1.6s"
                    repeatCount="indefinite"
                  />
                </>
              )}
            </circle>
          </svg>

          {/* ----- DESKTOP FLOATING CARDS (HIDDEN ON MOBILE/TABLET) ----- */}
          {/* {data.map((pt, idx) => {
            const isAct = activeIdx === idx;
            
            // To prevent covering the center image, we scale descriptions outward on a wide radius vector
            const cardRadiusOffset = labelRadius + 55; 
            const pos = toXY(pt.angle, cardRadiusOffset);
            
            const leftPercent = `${((CX + pos.x) / 500) * 100}%`;
            const topPercent = `${((CY + pos.y) / 500) * 100}%`;

            return (
              <div
                key={pt.id + "-card-desktop"}
                // 'hidden lg:block' keeps this layout from displaying on smaller screens entirely
                className={`hidden lg:block absolute z-40 w-64 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-400 ease-in-out ${
                  isAct && isPaused 
                    ? "opacity-100 pointer-events-auto" 
                    : "opacity-0 pointer-events-none"
                }`}
                style={{
                  left: leftPercent,
                  top: topPercent,
                }}
              >
                <ContentCard
                  key={pt.id + "-" + pauseKey}
                  point={pt}
                  pauseMs={Pause_Ms}
                />
              </div>
            );
          })} */}

          {data.map((pt, idx) => {
            const isAct = activeIdx === idx;

            const cardRadiusOffset = labelRadius + 20; // Reduced slightly since we shift horizontally now
            const pos = toXY(pt.angle, cardRadiusOffset);

            const leftPercent = `${((CX + pos.x) / 500) * 100}%`;
            const topPercent = `${((CY + pos.y) / 500) * 100}%`;

            // --- NEW OFFSET LOGIC ---
            // Normalize angle between 0 and 360
            const a = ((pt.angle % 360) + 360) % 360;

            let alignmentClass = "-translate-x-1/2 -translate-y-1/2"; // --- fallback center
            if (a >= 0 && a < 90)
              alignmentClass = "translate-x-[40%] -translate-y-1/4"; // --- Top-Right: shift right, down slightly
            if (a >= 90 && a < 180)
              alignmentClass = "translate-x-[40%] -translate-y-2/4"; // --- Bottom-Right: shift right, up slightly
            if (a >= 180 && a < 270)
              alignmentClass = "-translate-x-[105%] -translate-y-2/4"; // --- Bottom-Left: shift left, up slightly
            if (a >= 270 && a <= 360)
              alignmentClass = "-translate-x-[105%] -translate-y-1/4"; // --- Top-Left: shift left, down slightly

            return (
              <div
                key={pt.id + "-card-desktop"}
                className={`hidden lg:block absolute z-40 w-64 transition-opacity duration-400 ease-in-out ${alignmentClass} ${
                  isAct && isPaused
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                }`}
                style={{
                  left: leftPercent,
                  top: topPercent,
                }}
              >
                <ContentCard
                  key={pt.id + "-" + pauseKey}
                  point={pt}
                  pauseMs={Pause_Ms}
                />
              </div>
            );
          })}
        </div>

        {/* ----- MOBILE COMPACT FALLBACK CONTAINER (DISPLAYED BELOW LG) ----- */}
        <div className="block lg:hidden w-72 mt-18 xs:mt-32 px-4 z-40 min-h-24">
          <ContentCard
            key={activePoint.id + "-" + pauseKey + "-mobile"}
            point={activePoint}
            pauseMs={Pause_Ms}
            isMobile={!isPaused}
          />
        </div>
      </div>
    </section>
  );
};

export default ModernTransformation;
