import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Code, Cloud } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Website Development",
    desc1: "Advanced website development efficiently combines solutions, digital systems, and smart solutions to drive continuous business innovation.",
    desc2: "We implement scalable platforms and connected solutions, ensuring continuous change, innovation, and optimized operational performance.",
    align: "left",
    icon: (
      <div className="w-32 h-28 sm:w-40 sm:h-32 bg-gradient-to-br from-lime-400 to-lime-600 rounded-2xl shadow-[0_0_30px_rgba(163,230,53,0.3)] flex items-center justify-center p-4 border border-lime-300/40">
        <div className="w-full h-full bg-lime-950/20 rounded-lg flex flex-col p-2 justify-between">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-lime-900/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-lime-900/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-lime-900/50"></div>
          </div>
          <Code className="w-10 h-10 text-lime-950 self-center stroke-[2.5]" />
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "Application Development",
    desc1: "We engineer highly scalable app solutions leveraging advanced systems, transforming connected platforms to enable smart innovation.",
    desc2: "Our app development empowers businesses with smart cloud platforms, delivering innovative solutions and measurable growth.",
    align: "right",
    icon: (
      <div className="w-32 h-28 sm:w-40 sm:h-32 bg-gradient-to-br from-lime-400 to-lime-600 rounded-2xl shadow-[0_0_30px_rgba(163,230,53,0.3)] flex items-center justify-center p-4 border border-lime-300/40">
        <span className="font-mono text-3xl font-bold text-lime-950 tracking-tighter">&lt;cde</span>
      </div>
    )
  },
  {
    id: 3,
    title: "Cybersecurity",
    desc1: "We provide advanced cybersecurity solutions that truly protect your systems, ensuring secure operations and business continuity.",
    desc2: "Our smart-driven cybersecurity strategies safeguard data, enhance user trust, and enable scalable, robust innovative business growth.",
    align: "left",
    icon: (
      <div className="w-32 h-36 sm:w-36 sm:h-40 bg-gradient-to-br from-lime-400 to-lime-600 rounded-[2.5rem] shadow-[0_0_30px_rgba(163,230,53,0.3)] flex flex-col items-center justify-center relative p-4 border border-lime-300/40">
        <div className="w-14 h-12 border-4 border-lime-950 rounded-t-full absolute -top-8"></div>
        <div className="w-5 h-7 bg-lime-950 rounded-full mt-2"></div>
      </div>
    )
  },
  {
    id: 4,
    title: "IoT Development",
    desc1: "We deliver advanced IoT development solutions, integrating truly smart intelligent systems to enable effortless tech transformation.",
    desc2: "Our IoT platforms empower innovation, creating connected systems that optimize operations and drive smart scalable digital growth.",
    align: "right",
    icon: (
      <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-lime-400 to-lime-600 rounded-full shadow-[0_0_30px_rgba(163,230,53,0.3)] flex items-center justify-center p-6 border border-lime-300/40">
        <Cloud className="w-16 h-16 text-lime-950 stroke-[2]" />
      </div>
    )
  },
  {
    id: 5,
    title: "API Development",
    desc1: "Our API development services create highly robust connected systems that enable efficient integration and continuous innovation.",
    desc2: "We deliver scalable APIs designed to easily optimize workflows, enhance performance, and drive reliable business transformation.",
    align: "left",
    icon: (
      <div className="w-36 h-28 sm:w-44 sm:h-32 bg-gradient-to-br from-lime-400 to-lime-600 rounded-xl shadow-[0_0_30px_rgba(163,230,53,0.3)] flex flex-col items-center justify-center p-3 border border-lime-300/40">
        <div className="bg-lime-950/20 px-5 py-2 rounded-md text-lime-950 font-bold text-xl tracking-wider">
          API
        </div>
      </div>
    )
  }
];

const ServicesDummy = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 40%", "end 80%"],
    // markers: true,
  });

  // SVG Paths exact anchors: Segment 1 (Card 1 to Card 2), Segment 2 (Card 2 to 3), etc.
  const segmentPaths = [
    "M 750 80 C 500 220, 250 180, 250 380",   // Card 1 (Right) -> Card 2 (Left)
    "M 250 380 C 250 580, 750 540, 750 780",  // Card 2 (Left)  -> Card 3 (Right)
    "M 750 780 C 750 980, 250 940, 250 1180", // Card 3 (Right) -> Card 4 (Left)
    "M 250 1180 C 250 1380, 750 1340, 750 1580"// Card 4 (Left)  -> Card 5 (Right)
  ];

  const totalSegments = segmentPaths.length;

  return (
    <div className="w-full min-h-screen bg-black text-white py-24 px-4 sm:px-8 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(163,230,53,0.08),transparent_60%)] pointer-events-none" />

      <div ref={containerRef} className="max-w-6xl mx-auto relative">
        
        {/* Continuous SVG Connecting Line Overlay */}
        <svg
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox="0 0 1000 1660"
          preserveAspectRatio="none"
        >
          {segmentPaths.map((pathD, idx) => {
            // Divide scroll timeline into non-overlapping sequential slots
            const start = idx / totalSegments;
            const end = (idx + 1) / totalSegments;

            return (
              <DynamicPath
                key={idx}
                d={pathD}
                scrollYProgress={scrollYProgress}
                start={start}
                end={end}
              />
            );
          })}
        </svg>

        {/* Content Items */}
        <div className="space-y-40 sm:space-y-48 relative z-20">
          {services.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col md:flex-row items-center justify-between gap-12 ${
                item.align === "right" ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Text Side */}
              <div className="w-full md:w-5/12 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-lime-400 shadow-[0_0_12px_#a3e635]" />
                  <h3 className="text-xl sm:text-2xl font-bold tracking-wide text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  {item.desc1}
                </p>
                <p className="text-lime-400/90 text-xs sm:text-sm leading-relaxed">
                  {item.desc2}
                </p>
              </div>

              {/* Graphic Side */}
              <div className="w-full md:w-5/12 flex justify-center items-center">
                <div className="transform transition duration-300 hover:scale-105">
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

// Individual path component with start and end sequence range
const DynamicPath = ({ d, scrollYProgress, start, end }) => {
  // Map overall scroll to strictly [0, 1] ONLY within this segment's window
  const pathRange = useTransform(scrollYProgress, [start, end], [0, 1]);
  const smoothPath = useSpring(pathRange, { stiffness: 120, damping: 25 });

  return (
    <motion.path
      d={d}
      fill="none"
      stroke="#a3e635"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      style={{
        pathLength: smoothPath,
        opacity: smoothPath
      }}
    />
  );
};

export default ServicesDummy;