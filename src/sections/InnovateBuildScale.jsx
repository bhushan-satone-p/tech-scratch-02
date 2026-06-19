import HeadingButton from "../components/HeadingButton";
import { easeInOut, motion } from "framer-motion";
import AnimatedHeading from "../components/AnimatedHeading";

const InnovateBuildScale = () => {
  const headingOne = [
    { text: "Digital futures begin with intelligent innovation" },
  ];

  return (
    <section className="relative">
      <img
        src="./images/digital-features-ellipse-bg.png"
        alt="digital-features-ellipse-bg"
        className="absolute -top-28 w-full h-full"
      />

      <div className="py-12 container mx-auto flex flex-col lg:flex-row gap-12 lg:relative -xs:h-[98vh] sm:h-[92vh] md:h-screen lg:h-[84vh] xl:h-screen">
        {/* ----- left column visuals ----- */}
        <div className="lg:w-[36%] z-40 relative lg:top-36">
          <HeadingButton text="innovate, build, scale" />
          {/* <h1 className="text-3xl sm:text-5xl font-medium mt-5 pb-3 leading-tight">
            Digital futures begin with intelligent innovation
          </h1> */}
          <AnimatedHeading
            textChunks={headingOne}
            className="font-medium mt-5 pb-3"
          />
          <p className="text-(--text-color) text-lg">
            We deliver advanced tech solutions with flawless integration,
            empowering businesses through scalable systems and digital
            innovation that drive sustainable growth.
          </p>
        </div>

        {/* ----- right column visuals ----- */}
        <div className="lg:w-[64%] w-full digital-features-bg">
          <div className="relative sm:top-20">
            <div className="absolute z-10">
              <img
                src="./images/digital-features-bg.png"
                alt="digital-features-bg"
                className=""
              />
            </div>
            <div className="absolute z-20 left-1/2 -translate-x-1/5">
              <motion.img
                src="./images/svg/digital-features.svg"
                alt="digital-features"
                className="w-[80%] origin-center" // ----- ensures it flips cleanly around its center axis
                // ----- 180 degrees means it starts completely turned around backwards
                initial={{
                  opacity: 0,
                  x: 280,
                  y: 300,
                  scale: 0.9,
                  rotate: -30,
                }}
                // ----- flips smoothy to the front view
                animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
                transition={{
                  duration: 2, // ----- how long the spin takes (in
                  // seconds)
                  delay: 0.8, // ----- small delay so the user sees the spin happen
                  ease: easeInOut, // ----- a smooth custom cubic-bezier ease-out curve
                }}
              />
            </div>
          </div>
        </div>

        {/* ----- background image layer ----- */}
        <div className="hidden xl:block absolute top-[80%] sm:top-[74%] md:top-[88%] lg:top-[40%] z-30">
          <img
            src="./images/digital-features-background.png"
            alt="digital-features-background"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default InnovateBuildScale;
