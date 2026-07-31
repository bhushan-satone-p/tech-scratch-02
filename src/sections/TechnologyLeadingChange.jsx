import { motion, useSpring, useScroll } from "framer-motion";
import { useRef } from "react";
import TimelineItem from "../components/TimelineItem";
import AnimatedHeading from "../components/AnimatedHeading";

const TechnologyLeadingChange = ({ data }) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // ----- start tracking when the top of the container hits center
    // ----- end tracking when the bottom of the container hits center
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const headingTwo = [{ text: "Technology Leading Change" }];

  return (
    <section className="max-w-326 px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0 mx-auto py-12">
      <div>
        {/* <h2 className="text-3xl sm:text-5xl text-center mb-2.5">
          Technology leading change
        </h2> */}
        <AnimatedHeading
          textChunks={headingTwo}
          className="text-center mb-4"
        />
        <p className="text-center text-base font-light mb-12">
          Delivering technical services that optimize digital workflows, foster{" "}
          <br className='md:block hidden' /> innovation, and achieve sustainable business growth
        </p>

        {/* ----- ----- timeline ----- ----- */}
        <div className="relative">
          <div
            ref={containerRef}
            className="absolute left-6 md:left-1/2 -translate-x-1/2 w-0.5 z-10 top-32 bottom-32 md:bottom-40"
          >
            {/* ----- ----- background line ----- ----- */}
            <div className="absolute inset-0 bg-white/10"></div>
            {/* ----- ----- running primary color line ----- ----- */}
            <motion.div
              style={{ scaleY }}
              className="absolute inset-0 bg-(--primary-color) origin-top shadow-[0_0_20px_#c1f17e]"
            />
          </div>

          {/* ----- ----- items ----- ----- */}
          <div className="relative z-20 space-y-8">
            {data?.map((item, index) => (
              <TimelineItem
                data={data}
                key={index}
                item={item}
                index={index}
                springValue={scaleY}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyLeadingChange;
