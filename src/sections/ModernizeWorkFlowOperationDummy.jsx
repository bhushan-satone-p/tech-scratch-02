import {
  FileText,
  GitBranch,
  Palette,
  Code,
  Headphones,
  ChevronsRight,
  CornerDownLeft,
} from "lucide-react";
import IsometricBoxSvg from "../components/IsometricBoxSvg";

const steps = [
  {
    id: 1,
    title: "Requirement Gathering",
    icon: FileText,
    // Desktop positioning coordinates inside container relative grid
    position: "top-10 left-[8%]",
  },
  {
    id: 2,
    title: "Prototyping",
    icon: GitBranch,
    position: "top-28 left-[28%]",
  },
  {
    id: 3,
    title: "Design",
    icon: Palette,
    position: "top-48 left-[48%]",
  },
  {
    id: 4,
    title: "Development",
    icon: Code,
    position: "top-[17rem] left-[68%]",
  },
  {
    id: 5,
    title: "Support and Maintenance",
    icon: Headphones,
    position: "top-[26rem] left-[48%]",
  },
];

const ModernizeWorkFlowOperationDummy = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#070908] flex items-center justify-center p-6 overflow-hidden">
      {/* --- Dark Dot Grid Background Pattern --- */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#27272a 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative w-full max-w-6xl mx-auto py-12">
        {/* --- 1. Mobile & Tablet Layout (Stacked Vertical Flow) --- */}
        <div className="flex flex-col items-center gap-8 lg:hidden">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="flex flex-col items-center text-center"
              >
                {/* Text Label */}
                <span className="text-white font-medium text-sm sm:text-base mb-3 tracking-wide">
                  {step.title}
                </span>

                {/* 3D Green Isometric Platform */}
                <IsometricCard Icon={Icon} />

                {/* Down Arrow for Mobile Connections */}
                {index < steps.length - 1 && (
                  <div className="mt-6 text-[#5b8c32] animate-pulse">
                    <ChevronsRight className="w-6 h-6 rotate-90" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* --- 2. Desktop Layout (Staggered Flow matching design) --- */}
        <div className="hidden lg:block relative w-full h-[650px]">
          {/* Flow Connector Arrows */}
          <div className="absolute inset-0 pointer-events-none z-10 text-[#5a7c39]">
            {/* Step 1 -> 2 Arrow */}
            <ChevronsRight className="absolute top-[135px] left-[25.5%] w-6 h-6" />

            {/* Step 2 -> 3 Arrow */}
            <ChevronsRight className="absolute top-[215px] left-[45.5%] w-6 h-6" />

            {/* Step 3 -> 4 Arrow */}
            <ChevronsRight className="absolute top-[295px] left-[65.5%] w-6 h-6" />

            {/* Step 4 -> 5 Arrow (Corner Turn Down-Left) */}
            <CornerDownLeft className="absolute top-[440px] left-[70%] w-7 h-7" />
          </div>

          {/* Node Render Loop */}
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className={`absolute ${step.position} flex flex-col items-center text-center transition-transform hover:scale-105 duration-300 z-20`}
              >
                {/* Title */}
                <h3 className="text-white font-medium text-sm xl:text-base mb-4 tracking-wide max-w-[180px]">
                  {step.title}
                </h3>

                {/* 3D Green Platform Badge */}
                <IsometricCard Icon={Icon} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* --- Reusable 3D Isometric Card Component --- */
const IsometricCard = ({ Icon }) => {
  return (
    <div className="relative group cursor-pointer">
      {/* 3D Extruded Base (Dark Green Shadow Layer) */}
      <div className="w-32 h-20 bg-[#162a12] rounded-3xl transform rotate-[-28deg] skew-x-[38deg] shadow-[0_15px_25px_rgba(0,0,0,0.8)] border border-[#1e3b18]" />

      {/* 3D Top Surface (Bright Green Gradient Layer) */}
      <IsometricBoxSvg>
        {/* Counter-rotate the Icon so it stays upright */}
        <div className="transform skew-x-[-38deg] rotate-[28deg] text-[#1b3412] flex items-center justify-center">
          <Icon className="w-9 h-9 stroke-[2.2]" />
        </div>
      </IsometricBoxSvg>
    </div>
  );
};

export default ModernizeWorkFlowOperationDummy;
