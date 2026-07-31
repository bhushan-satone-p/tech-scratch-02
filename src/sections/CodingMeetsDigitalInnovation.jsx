import { useEffect, useRef } from "react";
import DynamicInteractiveIcon from "../components/DynamicInteractiveIcon";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CodingMeetsDigitalInnovation = ({ data }) => {
  const sectionRef = useRef(null);
  const robotRef = useRef(null);
  const tracksRef = useRef(null);
  const iconsContainerRef = useRef(null);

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
      className="pt-12 xs:relative h-[74vh] xs:h-[94vh] md:h-screen flex flex-col items-center max-w-326 mx-auto px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0"
      ref={sectionRef}
    >
      {/* Title section */}
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-5xl mb-5 lg:w-lg mx-auto">
          Coding Meets Digital nnovation
        </h2>
        <p className="text-white lg:w-160 mx-auto text-base font-light">
          Elevate your projects with streamlined code. Crafting efficient
          solutions for cutting-edge platforms.
        </p>
      </div>

      {/* Mobile view fallback */}
      <div className="xl:hidden block mt-12">
        <img
          src="./images/coding-meets-digital-innovation-mobile.png"
          alt="coding-meets-digital-innovation"
        />
      </div>

      {/* ----- Main studio scene container ----- */}
      <div className="relative w-full z-20 h-96 xs:h-[80vh] max-w-326 mx-auto xl:block hidden">
        {/* ----- Background Ellipse Tracks ----- */}
        <div
          ref={tracksRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src="./images/inner-ellipse.png"
            alt="inner-ellipse"
            className="absolute w-[40%]"
          />
          <img
            src="./images/middle-ellipse.png"
            alt="middle-ellipse"
            className="absolute w-[70%]"
          />
          <img
            src="./images/outer-ellipse.png"
            alt="outer-ellipse"
            className="absolute w-full"
          />
        </div>

        {/* ----- Dynamic Interactive Icons Array ----- */}
        <div ref={iconsContainerRef}>
          {data?.map((pin, idx) => {
            const isLast = idx === data.length - 1;

            return (
              <DynamicInteractiveIcon
                isActivated={true}
                isLast={isLast}
                pin={pin}
                key={idx}
              />
            );
          })}
        </div>

        {/* ----- Center Robot ----- */}
        <div
          ref={robotRef}
          className="absolute inset-0 flex items-center justify-center left-1/2 -top-58 z-10 pointer-events-none will-change-transform"
        >
          {/* Match the robot video width to the inner/middle ellipse ratio (e.g. 40%-50%) */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-[45%] max-w-102 object-contain"
          >
            <source src="./videos/robot.webm" type="video/webm" />
            <source src="./videos/robot.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default CodingMeetsDigitalInnovation;
