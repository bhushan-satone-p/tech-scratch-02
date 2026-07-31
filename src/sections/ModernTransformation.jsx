import { useState, useEffect, useRef, useCallback } from "react";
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
  const Travel_Ms = 2000; // Faster travel on click for a snappy feel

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

  // ----- core transition function -----
  const animateToIdx = useCallback(
    (targetIdx) => {
      // Clear any pending timers/animations immediately
      cancelAnimationFrame(animRef.current);
      clearTimeout(timerRef.current);

      setIsPaused(false);
      const fromAngle = orbAngleRef.current;
      const toAngle = data[targetIdx].angle;
      const delta = shortClockwiseDelta(fromAngle, toAngle);

      // If already at the target index
      if (delta === 0) {
        setIsPaused(true);
        setActiveIdx(targetIdx);
        currentIdxRef.current = targetIdx;
        setPauseKey((k) => k + 1);

        // Wait Pause_Ms before moving to the NEXT step
        timerRef.current = setTimeout(() => {
          animateToIdx((targetIdx + 1) % data.length);
        }, Pause_Ms);
        return;
      }

      const start = performance.now();

      const tick = (now) => {
        const t = Math.min((now - start) / Travel_Ms, 1);
        const angle = fromAngle + delta * easeInOut(t);
        setOrbAngle(angle);

        if (t < 1) {
          animRef.current = requestAnimationFrame(tick);
        } else {
          // --- ARRIVED AT CLICKED LABEL ---
          orbAngleRef.current = toAngle;
          setOrbAngle(toAngle);
          currentIdxRef.current = targetIdx;
          setActiveIdx(targetIdx); // Show active card for THIS clicked label
          setIsPaused(true);
          setPauseKey((k) => k + 1);

          // NOW start the timer to move to the NEXT item from here
          timerRef.current = setTimeout(() => {
            const nextIdx = (targetIdx + 1) % data.length;
            animateToIdx(nextIdx);
          }, Pause_Ms);
        }
      };

      animRef.current = requestAnimationFrame(tick);
    },
    [data, Pause_Ms, Travel_Ms]
  );

  // ----- direct click handler -----
  const handleItemClick = (idx) => {
    // Force transition to the clicked label
    animateToIdx(idx);
  };

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      const nextIdx = (currentIdxRef.current + 1) % data.length;
      animateToIdx(nextIdx);
    }, Pause_Ms);

    return () => {
      cancelAnimationFrame(animRef.current);
      clearTimeout(timerRef.current);
    };
  }, [animateToIdx, Pause_Ms]);

  const CX = 250;
  const CY = 290;
  const R_OUT = 280;
  const R_MID = 220;
  const R_IN = 160;
  const orbPos = toXY(orbAngle, R_OUT);
  const activePoint = data[activeIdx];

  const labelRadius = R_OUT + 30;
  const headingTwo = [{ text: "Catalysts Of Positive Change" }];

  return (
    <section className="max-w-326 py-12 mx-auto relative flex flex-col items-center select-none px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
      <div className="text-center mb-10 sm:mb-16">
        <AnimatedHeading textChunks={headingTwo} className="mb-3" />
        <p className="text-base font-light">
          Empowering enterprises through advanced tech solutions and{" "}
          <br className="hidden md:block" />
          systems built for innovation, scalability, and lasting growth.
        </p>
      </div>

      <div className="mx-auto w-full max-w-125 lg:max-w-212 flex flex-col items-center justify-center relative sm:pb-10 lg:pb-20 px-4">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at center, rgba(22, 163, 74, 0.11) 0%, transparent 70%)",
          }}
        />

        <div className="flex items-center justify-center relative w-full lg:w-125 aspect-square">
          {/* Center Video */}
          <div className="absolute overflow-hidden flex items-center justify-center z-20 w-[60%] h-[60%] top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none">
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
            style={{ display: "block", overflow: "visible", zIndex: 10 }}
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

            {/* Clickable Node Dots */}
            {data.map((pt, idx) => {
              const p = toXY(pt.angle, R_OUT);
              const isAct = activeIdx === idx && isPaused;
              return (
                <g
                  key={idx}
                  onClick={() => handleItemClick(idx)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={CX + p.x}
                    cy={CY + p.y}
                    r={22}
                    fill="transparent"
                  />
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

            {/* Clickable Static Labels */}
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
                  onClick={() => handleItemClick(idx)}
                  style={{ transition: "fill 0.5s ease" }}
                  className="text-lg sm:text-xl select-none cursor-pointer hover:opacity-80"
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
              className="pointer-events-none"
            />
            <circle
              cx={CX + orbPos.x}
              cy={CY + orbPos.y}
              r={isPaused ? 7 : 5}
              fill="#4ade80"
              filter="url(#glow)"
              className="pointer-events-none"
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

          {/* Floating Desktop Cards */}
          {data.map((pt, idx) => {
            const isAct = activeIdx === idx;
            const cardRadiusOffset = labelRadius + 20;
            const pos = toXY(pt.angle, cardRadiusOffset);

            const leftPercent = `${((CX + pos.x) / 500) * 100}%`;
            const topPercent = `${((CY + pos.y) / 500) * 100}%`;

            const a = ((pt.angle % 360) + 360) % 360;

            let alignmentClass = "-translate-x-1/2 -translate-y-1/2";
            if (a >= 0 && a < 90)
              alignmentClass = "translate-x-[40%] -translate-y-1/4";
            if (a >= 90 && a < 180)
              alignmentClass = "translate-x-[40%] -translate-y-2/4";
            if (a >= 180 && a < 270)
              alignmentClass = "-translate-x-[105%] -translate-y-2/4";
            if (a >= 270 && a <= 360)
              alignmentClass = "-translate-x-[105%] -translate-y-1/4";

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

        {/* Mobile View */}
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