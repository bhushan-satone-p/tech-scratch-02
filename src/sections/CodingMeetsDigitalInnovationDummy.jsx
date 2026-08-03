import { Atom, FileCode2, Code, Terminal, Layers } from "lucide-react";

const CodingMeetsDigitalInnovationDummy = () => {
// Icons mapping to match the image icons (CSS3, JS, HTML5, Python, React, Node/JS)
  const leftNodes = [
    {
      id: 1,
      name: "CSS3",
      icon: <FileCode2 className="w-6 h-6 sm:w-8 sm:h-8 text-white" />,
      pos: "left-[8%] md:left-[12%] bottom-[20%] md:bottom-[28%]",
      lineHeight: "h-24 md:h-36",
    },
    {
      id: 2,
      name: "JavaScript",
      icon: <Code className="w-6 h-6 sm:w-8 sm:h-8 text-white" />,
      pos: "left-[24%] md:left-[26%] bottom-[40%] md:bottom-[50%]",
      lineHeight: "h-36 md:h-52",
    },
    {
      id: 3,
      name: "HTML5",
      icon: <Terminal className="w-6 h-6 sm:w-8 sm:h-8 text-white" />,
      pos: "left-[38%] md:left-[39%] bottom-[24%] md:bottom-[32%]",
      lineHeight: "h-28 md:h-40",
    },
  ];

  const rightNodes = [
    {
      id: 4,
      name: "Python",
      icon: (
        <span className="text-xl sm:text-2xl font-bold text-white font-mono">
          +
        </span>
      ),
      pos: "right-[38%] md:right-[39%] bottom-[24%] md:bottom-[32%]",
      lineHeight: "h-28 md:h-40",
    },
    {
      id: 5,
      name: "React",
      icon: <Atom className="w-6 h-6 sm:w-8 sm:h-8 text-white" />,
      pos: "right-[24%] md:right-[26%] bottom-[40%] md:bottom-[50%]",
      lineHeight: "h-36 md:h-52",
    },
    {
      id: 6,
      name: "Node.js",
      icon: <Layers className="w-6 h-6 sm:w-8 sm:h-8 text-white" />,
      pos: "right-[8%] md:right-[12%] bottom-[20%] md:bottom-[28%]",
      lineHeight: "h-24 md:h-36",
    },
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#050805] text-white flex flex-col items-center justify-between overflow-hidden px-4 py-12 md:py-20 select-none">
      {/* Background Radial Glow */}
      {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-950/20 blur-[120px] rounded-full pointer-events-none" /> */}

      {/* Header Text Section */}
      <div className="z-20 text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-tight text-emerald-50/95 font-sans">
          Coding meets <br />
          <span className="font-normal text-white">digital innovation</span>
        </h1>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg font-light max-w-lg mx-auto leading-relaxed">
          Elevate your projects with streamlined code. <br />
          Crafting efficient solutions for cutting-edge platforms.
        </p>
      </div>

      {/* Interactive 3D Platform Section */}
      <div className="relative w-full max-w-6xl h-[450px] sm:h-[550px] md:h-[650px] flex items-center justify-center mt-6">
        {/* Elliptical Concentric Rings Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Outer Ellipse */}
          <div className="w-[95%] h-[75%] rounded-[100%] border border-emerald-900/30 shadow-[0_0_50px_rgba(16,185,129,0.03)]" />
          {/* Middle Ellipse */}
          <div className="absolute w-[75%] h-[55%] rounded-[100%] border border-emerald-900/40" />
          {/* Inner Ellipse */}
          <div className="absolute w-[50%] h-[35%] rounded-[100%] border border-emerald-800/50" />
        </div>

        {/* Center Mascot & Glow Base */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Mascot Glow Shadow Base */}
          <div className="absolute -bottom-6 w-56 sm:w-72 md:w-96 h-14 sm:h-20 bg-emerald-500/15 rounded-[100%] blur-md border border-emerald-500/20" />

          {/* 3D Robot Mascot (SVG Representation) */}
          <div className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-60 md:h-60 drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:scale-105">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="botBody"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="60%" stopColor="#D1D5DB" />
                  <stop offset="100%" stopColor="#9CA3AF" />
                </linearGradient>
                <linearGradient
                  id="botDark"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#111827" />
                  <stop offset="100%" stopColor="#030712" />
                </linearGradient>
                <filter
                  id="greenGlow"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite
                    in="SourceGraphic"
                    in2="blur"
                    operator="over"
                  />
                </filter>
              </defs>

              {/* Ears */}
              <path
                d="M45 55 C40 30, 55 20, 60 25 L65 55 Z"
                fill="url(#botBody)"
              />
              <path
                d="M155 55 C160 30, 145 20, 140 25 L135 55 Z"
                fill="url(#botBody)"
              />

              {/* Head */}
              <rect
                x="50"
                y="35"
                width="100"
                height="70"
                rx="35"
                fill="url(#botBody)"
              />
              {/* Visor */}
              <rect
                x="60"
                y="48"
                width="80"
                height="44"
                rx="22"
                fill="url(#botDark)"
              />
              {/* Glowing Eyes */}
              <ellipse
                cx="80"
                cy="70"
                rx="10"
                ry="7"
                fill="#10B981"
                filter="url(#greenGlow)"
              />
              <ellipse
                cx="120"
                cy="70"
                rx="10"
                ry="7"
                fill="#10B981"
                filter="url(#greenGlow)"
              />

              {/* Body */}
              <path
                d="M65 115 C65 110, 135 110, 135 115 C140 155, 120 185, 100 185 C80 185, 60 155, 65 115 Z"
                fill="url(#botBody)"
              />
              {/* Chest Accent Line */}
              <path
                d="M80 170 Q 100 178 120 170"
                stroke="#10B981"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#greenGlow)"
              />

              {/* Floating Arms */}
              <rect
                x="38"
                y="118"
                width="18"
                height="40"
                rx="9"
                fill="url(#botBody)"
              />
              <rect
                x="144"
                y="118"
                width="18"
                height="40"
                rx="9"
                fill="url(#botBody)"
              />
            </svg>
          </div>
        </div>

        {/* Left Side Floating Nodes */}
        {leftNodes.map((node) => (
          <div
            key={node.id}
            className={`absolute ${node.pos} flex flex-col items-center z-20 group cursor-pointer`}
          >
            {/* Glowing Icon Badge */}
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-[#121c14] border border-emerald-500/40 flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.25)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] group-hover:border-emerald-400">
              <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-sm" />
              {node.icon}
            </div>

            {/* Vertical Pin Line */}
            <div
              className={`w-[1px] bg-gradient-to-b from-emerald-500/60 to-emerald-500/10 ${node.lineHeight}`}
            />

            {/* Floor Anchor Dot */}
            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
          </div>
        ))}

        {/* Right Side Floating Nodes */}
        {rightNodes.map((node) => (
          <div
            key={node.id}
            className={`absolute ${node.pos} flex flex-col items-center z-20 group cursor-pointer`}
          >
            {/* Glowing Icon Badge */}
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-[#121c14] border border-emerald-500/40 flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.25)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] group-hover:border-emerald-400">
              <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-sm" />
              {node.icon}
            </div>

            {/* Vertical Pin Line */}
            <div
              className={`w-[1px] bg-gradient-to-b from-emerald-500/60 to-emerald-500/10 ${node.lineHeight}`}
            />

            {/* Floor Anchor Dot */}
            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CodingMeetsDigitalInnovationDummy;