import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const services = [
  {
    id: 1,
    title: "Website Development",
    desc1:
      "Advanced website development efficiently combines innovative solutions, digital systems, and intelligent technologies to drive continuous business innovation, enhance user engagement, and improve operational efficiency.",
    desc2:
      "We implement scalable platforms and connected solutions that adapt to evolving requirements, ensuring continuous innovation, optimized performance, enhanced functionality, and seamless user experiences.",
    align: "left",
    icon: "website-development",
  },
  {
    id: 2,
    title: "App Development",
    desc1:
      "We engineer highly scalable application solutions leveraging advanced technologies and intelligent systems, transforming digital platforms to enable innovation, improve accessibility, enhance engagement, and optimize performance.",
    desc2:
      "Our app development services empower businesses with smart platforms and connected experiences, delivering innovative functionality, improved efficiency, measurable outcomes, seamless usability, and sustainable growth.",
    align: "right",
    icon: "application-development",
  },
  {
    id: 3,
    title: "Cybersecurity",
    desc1:
      "We provide advanced cybersecurity solutions that protect critical systems and digital assets, ensuring secure operations, minimizing risks, maintaining compliance, strengthening resilience, and supporting business continuity.",
    desc2:
      "Our security-driven strategies safeguard sensitive information, enhance user trust, prevent vulnerabilities, improve operational reliability, enable secure scalability, and create a strong foundation for sustainable business growth.",
    align: "left",
    icon: "cybersecurity",
  },
  {
    id: 4,
    title: "IoT Development",
    desc1:
      "We deliver advanced IoT development solutions that integrate intelligent devices and connected systems, enabling automation, streamlining operations, enhancing visibility, and accelerating digital transformation.",
    desc2:
      "Our IoT platforms empower innovation through real-time connectivity and data-driven insights, creating smart ecosystems that optimize performance, improve decision-making, support scalability, and drive continuous growth.",
    align: "right",
    icon: "iot-development",
  },
  {
    id: 5,
    title: "API Development",
    desc1:
      "Our API development services create robust connected systems that enable seamless integration between platforms, improve interoperability, streamline processes, enhance functionality, and support innovation.",
    desc2:
      "We deliver scalable APIs designed to optimize workflows, improve performance, simplify data exchange, increase operational efficiency, strengthen connectivity, and drive reliable business transformation and growth.",
    align: "left",
    icon: "api-development",
  },
];

const ServicesNew = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 40%", "end 80%"],
    // markers: true,
  });

  // --- --- --- svg paths exact anchors segment 1 (card 1 to card2), segment 2 (card 2 to 3), etc.
  const segmentPaths = [
    "M 750 80 C 500 220, 250 180, 250 380", // --- --- --- card1 (right) - card 2(left)
    "M 250 380 C 250 580, 750 540, 750 780", // --- --- --- card2 (left) - card3(right)
    "M 750 780 C 750 980, 250 940, 250 1180", // --- --- --- card3 (right) - card4(left)
    "M 250 1180 C 250 1380, 750 1340, 750 1580",
  ];

  const totalSegments = segmentPaths.length;

  return (
    <section className="max-w-326 mx-auto py-12 px-6 xs:px-12 sm:px-16 lg:px-18 xl">
      <div ref={containerRef} className="relative">
        {/* --- --- --- continuous svg connecting line overlay --- --- --- */}
        <svg
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox="0 0 1000 1660"
          preserveAspectRatio="none"
        >
          {segmentPaths.map((pathD, idx) => {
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

        {/* --- --- --- content items --- --- --- */}
        <div className="space-y-20 sm:space-y-48 relative z-20">
          {services.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col md:flex-row items-center justify-between gap-12 ${item.align === "right" ? "md:flex-row-reverse" : ""}`}
            >
              {/* --- --- --- text side --- --- --- */}
              <div className="w-full md:w-5/12 space-y-4">
                <div className="flex items-center gap-3 relative">
                  <div className="-left-14 absolute w-9 h-9 bg-[#232323] rounded-full hidden lg:flex items-center justify-center border border-white/10">
                    <div className="w-3 h-3 rounded-full bg-(--primary-color) shadow-[0_0_12px_#a3e635]" />
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-medium mb-3">
                    {item.title}
                  </h3>
                </div>
                <p className="text-base font-light mb-6">{item.desc1}</p>
                <p className="text-base font-light">{item.desc2}</p>
              </div>
              {/* --- --- --- graphic side --- --- --- */}
              <div className="w-full md:w-5/12 flex justify-center items-center">
                <div className="transform transition duration-300 hover:scale-105">
                  <img src={`./images/${item.icon}.png`} alt={item.title} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- --- --- individual path component with start and end sequence range
const DynamicPath = ({ d, scrollYProgress, start, end }) => {
  // --- --- --- map overall scroll to strictly [0, 1] ONLY within this segment's window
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
        opacity: smoothPath,
      }}
    />
  );
};

export default ServicesNew;
