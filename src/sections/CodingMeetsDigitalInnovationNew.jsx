import { useRef } from "react";

const CodingMeetsDigitalInnovationNew = () => {
  const sectionRef = useRef(null);

  return (
    <section
      className="relative w-full min-h-screen text-white flex flex-col items-center justify-between overflow-hidden px-6 xs:px-12 lg:px-18 2xl:px-0 "
      ref={sectionRef}
    >
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-5xl mb-5 lg:w-lg mx-auto">
          Coding Meets Digital Innovation
        </h2>
        <p className="text-white lg:w-160 mx-auto text-base font-light">
          Elevate your projects with streamlined code. Crafting efficient
          solutions for cutting-edge platforms.
        </p>
      </div>

      <div className="relative w-full max-w-6xl h-112 sm:h-138 md:h-162 flex items-center justify-center mt-6 scale-75">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img className="absolute" src="./images/outer-ellipse.png" />
          <img className="absolute w-[70%]" src="./images/middle-ellipse.png" />
          <img className="absolute w-[40%]" src="./images/inner-ellipse.png" />
        </div>

        <div className="relative -top-48 flex flex-col items-center">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full sm:w-[84%] md:w-[78%] lg:w-[64%] xl:w-[38%]  object-cover"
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
