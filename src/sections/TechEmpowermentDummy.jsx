import React, { useState } from "react";
import {
  Code2,
  Smartphone,
  ShieldCheck,
  Cpu,
  Cog,
} from "lucide-react";

// Tech nodes configuration matching the image design
const techNodes = [
  {
    id: "web-dev",
    label: "Web Development",
    icon: Code2,
    // Desktop coordinates relative to diagram viewport (%)
    desktopPos: "top-[58%] left-[10%]",
    labelPos: "right-full mr-4 text-right",
  },
  {
    id: "app-dev",
    label: "Application Development",
    icon: Smartphone,
    desktopPos: "top-[32%] left-[20%]",
    labelPos: "right-full mr-4 text-right",
  },
  {
    id: "cyber-security",
    label: "Cyber security",
    icon: ShieldCheck,
    desktopPos: "top-[16%] left-[50%] -translate-x-1/2",
    labelPos: "bottom-full mb-3 text-center w-max left-1/2 -translate-x-1/2",
  },
  {
    id: "iot-dev",
    label: "IOT Development",
    icon: Cpu,
    desktopPos: "top-[32%] right-[20%]",
    labelPos: "left-full ml-4 text-left",
  },
  {
    id: "api-dev",
    label: "API Development",
    icon: Cog,
    desktopPos: "top-[58%] right-[10%]",
    labelPos: "left-full ml-4 text-left",
  },
];

const TechEmpowermentNew = () => {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <section className="relative w-full min-h-screen bg-[#050608] text-white flex flex-col items-center justify-between py-12 px-4 sm:px-6 lg:px-8 overflow-hidden select-none">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* --- Header Section --- */}
      <div className="relative z-20 text-center max-w-2xl mx-auto mb-8 lg:mb-0">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-4">
          Tech empowerment
        </h2>
        <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
          Drive innovation and digital transformation with advanced technology
          solutions and smart systems designed for efficiency.
        </p>
      </div>

      {/* --- Main Diagram Viewport --- */}
      <div className="relative w-full max-w-5xl h-auto lg:h-[620px] my-auto flex flex-col lg:block items-center justify-center">
        
        {/* =========================================================
            DESKTOP ORBITAL LAYOUT (lg & up)
           ========================================================= */}
        <div className="hidden lg:block relative w-full h-full">
          
          {/* Orbital SVG Circles Background */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1000 600"
            fill="none"
          >
            {/* Inner Arc */}
            <path
              d="M 280 500 A 240 240 0 0 1 720 500"
              stroke="#1e293b"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {/* Middle Arc */}
            <path
              d="M 200 500 A 320 320 0 0 1 800 500"
              stroke="#334155"
              strokeWidth="1.5"
              opacity="0.6"
            />
            {/* Outer Arc */}
            <path
              d="M 120 500 A 400 400 0 0 1 880 500"
              stroke="#1e293b"
              strokeWidth="1.5"
              opacity="0.4"
            />
          </svg>

          {/* Interactive Tech Nodes */}
          {techNodes.map((node) => {
            const Icon = node.icon;
            const isHovered = activeNode === node.id;

            return (
              <div
                key={node.id}
                className={`absolute ${node.desktopPos} z-20 flex items-center group cursor-pointer transition-transform duration-300`}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
              >
                {/* Node Label */}
                <span
                  className={`absolute ${node.labelPos} text-sm font-medium whitespace-nowrap transition-colors duration-300 ${
                    isHovered ? "text-emerald-400" : "text-gray-200"
                  }`}
                >
                  {node.label}
                </span>

                {/* Glowing Circular Icon Badge */}
                <div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-[#0d1217] border transition-all duration-300 ${
                    isHovered
                      ? "border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.5)] scale-110"
                      : "border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                  }`}
                >
                  {/* Subtle inner ring */}
                  <div className="absolute inset-1 rounded-full border border-emerald-500/20 pointer-events-none" />

                  <Icon
                    className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-300 ${
                      isHovered ? "text-emerald-300" : "text-emerald-400/90"
                    }`}
                    strokeWidth={1.75}
                  />
                </div>
              </div>
            );
          })}

          {/* Center 3D Isometric Robot & Platform Illustration */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[420px] h-[380px] z-10 flex flex-col items-center justify-end pointer-events-none">
            
            {/* Robot Image */}
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600"
              alt="AI Mascot"
              className="w-48 h-48 object-contain -mb-8 z-20 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] animate-bounce-slow"
              style={{ animationDuration: "4s" }}
            />

            {/* 3D Isometric Stack Base */}
            <div className="relative w-80 h-44 flex flex-col items-center justify-end">
              {/* Top Cyan Tier */}
              <div className="w-56 h-14 bg-gradient-to-r from-cyan-600 to-teal-500 rounded-2xl transform rotate-[-25deg] skew-x-[35deg] shadow-lg border-t border-cyan-300/40 -mb-4 z-30" />

              {/* Middle Green Tier */}
              <div className="w-68 h-16 bg-gradient-to-r from-emerald-700 to-lime-600 rounded-2xl transform rotate-[-25deg] skew-x-[35deg] shadow-xl border-t border-emerald-400/30 -mb-4 z-20" />

              {/* Bottom Dark Blue Base Tier */}
              <div className="w-80 h-20 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl transform rotate-[-25deg] skew-x-[35deg] shadow-2xl border-t border-indigo-500/20 z-10" />
            </div>
          </div>
        </div>

        {/* =========================================================
            MOBILE & TABLET LAYOUT (< lg)
           ========================================================= */}
        <div className="flex lg:hidden flex-col items-center w-full space-y-8 mt-4">
          
          {/* Mobile Mascot Artwork */}
          <div className="relative w-64 h-64 flex flex-col items-center justify-center">
            <div className="w-40 h-20 bg-emerald-500/10 rounded-full blur-xl absolute bottom-4" />
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-cyan-500 via-emerald-500 to-indigo-600 p-0.5 shadow-xl">
              <div className="w-full h-full bg-[#090d12] rounded-[14px] flex items-center justify-center">
                <Cpu className="w-16 h-16 text-emerald-400 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Grid of Tech Cards for Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full px-2">
            {techNodes.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[#0b0f14] border border-emerald-500/20 hover:border-emerald-400/60 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-950/40 border border-emerald-500/30 shrink-0">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-200">
                    {node.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TechEmpowermentNew;