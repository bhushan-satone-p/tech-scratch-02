import { useRef, useEffect } from "react";
import DynamicInteractiveIconNew from "../components/DynamicInteractiveIconNew";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const CodingMeetsDigitalInnovationNew = ({ data }) => {
  const sectionRef = useRef(null);
  const iconsContainerRef = useRef(null);
  const robotRef = useRef(null);
  const tracksRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Only run desktop animation sequence on XL screens (>= 1280px)
      mm.add("(min-width: 1280px)", () => {
        const icons = iconsContainerRef.current?.children || [];
        const trackImages = tracksRef.current?.children || [];

        // 1. Initial hidden states
        gsap.set(robotRef.current, {
          opacity: 0,
          y: -250,
          scale: 0.8,
        });

        gsap.set(trackImages, {
          opacity: 0,
          scale: 0.85,
        });

        gsap.set(icons, {
          opacity: 0,
          scale: 0.5,
          y: 30,
        });

        // 2. Main ScrollTrigger Timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%", // Triggers when top of section reaches 70% of viewport
            toggleActions: "play none none none", // Fires once on scroll down
          },
        });

        // Step 1: Fade and expand the background tracks
        tl.to(trackImages, {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
        })
          // Step 2: Drop the robot down into position with bouncy physics
          .to(
            robotRef.current,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.2,
              ease: "bounce.out",
            },
            "-=0.4",
          )
          // Step 3: Pop in the dynamic interactive icons sequentially
          .to(
            icons,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.2,
              ease: "back.out(1.7)",
            },
            "-=0.6",
          );
      });
    }, sectionRef);

    return () => ctx.revert(); // Clean up triggers and listeners automatically
  }, []);

  return (
    <section
      className="relative w-full min-h-screen text-white flex flex-col items-center overflow-hidden py-12 px-6 xs:px-12 lg:px-18 2xl:px-0 max-w-326 mx-auto"
      ref={sectionRef}
    >
      {/* --- --- --- header text section --- --- --- */}
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-5xl mb-5 lg:w-lg mx-auto">
          Coding Meets Digital Innovation
        </h2>
        <p className="text-white lg:w-160 mx-auto text-base font-light">
          Elevate your projects with streamlined code. Crafting efficient
          solutions for cutting-edge platforms.
        </p>
      </div>

      <div className="xl:hidden block mt-12">
        <img
          src="./images/coding-meets-digital-innovation-mobile.png"
          alt="coding-meets-digital-innovation"
        />
      </div>

      <div className="relative w-full max-w-6xl h-112 sm:h-138 md:h-162 hidden xl:flex items-center justify-center mt-6">
        {/* --- --- --- elliptical images --- --- --- */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          ref={tracksRef}
        >
          <img className="absolute" src="./images/outer-ellipse.png" />
          <img className="absolute w-[70%]" src="./images/middle-ellipse.png" />
          <img className="absolute w-[40%]" src="./images/inner-ellipse.png" />
        </div>

        {/* --- --- --- floating nodes --- --- --- */}
        <div ref={iconsContainerRef}>
          {data?.map((pin, idx) => {
            const isLast = idx === data.length - 1;

            return (
              <DynamicInteractiveIconNew
                isActivated={true}
                isLast={isLast}
                pin={pin}
                key={idx}
              />
            );
          })}
        </div>

        {/* --- --- --- robot video --- --- --- */}
        <div
          ref={robotRef}
          className="relative -top-36 flex flex-col items-center"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full sm:w-[84%] md:w-[78%] lg:w-[64%] xl:w-[28%]  object-cover"
          >
            <source src="./videos/robot.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default CodingMeetsDigitalInnovationNew;
