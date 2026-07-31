import CounterCard from "../components/CounterCard";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const InnovationHub = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a MatchMedia instance
      const mm = gsap.matchMedia();

      // Only run animation on screens 1024px and wider (lg breakpoint)
      mm.add("(min-width: 1024px)", () => {
        const cards = containerRef.current.children;

        // Set initial hidden states
        gsap.set([cards[1], cards[2]], {
          opacity: 0,
          y: 40,
          scale: 0.8,
        });

        gsap.set(cards[1], { xPercent: 30 });
        gsap.set(cards[2], { xPercent: -30 });

        // Outer cards start further out and faded
        gsap.set(cards[0], { opacity: 0, xPercent: 50 });
        gsap.set(cards[3], { opacity: 0, xPercent: -50 });

        // Build timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play none none none",
          },
        });

        // Middle cards animate out from center
        tl.to([cards[1], cards[2]], {
          opacity: 1,
          xPercent: 0,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.2)", // Subtle overshoot for an organic spread effect
          // stagger: 0.1,
        })
          // Step 2: Outer cards (1 and 4) enter into their positions
          .to(
            [cards[0], cards[3]],
            {
              opacity: 1,
              xPercent: 0,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              // stagger: 0.2,
            },
            "-=0.3", // Slight overlap with middle card animation
          );
      });
    }, containerRef);

    return () => ctx.revert(); // Clean up triggers and matchMedia listeners
  }, []);

  return (
    <section className="max-w-326 py-12 mx-auto px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
      <div className="text-center mb-12 xl:mb-20">
        <motion.h2
          className="text-3xl sm:text-5xl font-semibold mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          Innovation hub
        </motion.h2>
        <p className="text-base font-light text-white">
          Our team delivers smart technology strategies and solutions,
          accelerating <br className="md:block hidden" /> business growth
          through advanced digital transformation.
        </p>
      </div>
      <div
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        ref={containerRef}
      >
        <div className="text-center bg-white/5 py-8 rounded-4xl flex gap-4 flex-col">
          <h6 className="text-xl mb-2">Support Availability</h6>
          <div className="text-4xl text-(--primary-color)">
            <span>24/7</span>
          </div>
          <div className="absolute bottom-0">
            <img
              src="./images/svg/expert-developers-bg.svg"
              alt="expert-developers-bg"
            />
          </div>
        </div>
        <CounterCard title="Projects Delivered" endValue={20} unit="+" />
        <CounterCard title="Innovations" endValue={100} unit="%" />
        <CounterCard title="User’s Retention" endValue={98} unit="%" />
      </div>
    </section>
  );
};

export default InnovationHub;
