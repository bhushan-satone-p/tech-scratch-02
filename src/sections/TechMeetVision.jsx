import HeadingButton from "../components/HeadingButton";
import CommonButton from "../components/CommonButton";
import AnimatedHeading from "../components/AnimatedHeading";

const TechMeetVision = () => {
  const headingTwo = [
    { text: "Delivering advanced " },
    { br: true },
    { text: "solutions, drive intelligent" },
    { br: true },
    { text: "operations" },
  ];

  return (
    <section className="py-12 container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* ----- ----- left side ----- ----- */}
        <div className="order-2 lg:order-1">
          <HeadingButton text="tech meet vision" />
          {/* <h1 className="text-3xl sm:text-5xl font-medium my-5">
            Delivering advanced <br /> solutions, drive intelligent <br />
            operations
          </h1> */}
          <AnimatedHeading
            textChunks={headingTwo}
            className="font-medium my-5"
          />
          <p className="text-lg text-(--text-color) mb-12">
            We enable businesses to embrace advanced tech services for complete
            digital transformation. Our innovative systems drive efficiency, and
            innovation in the tech landscape.
          </p>
          <CommonButton text="learn more" path="/service" />
        </div>

        {/* ----- ----- right side ----- ----- */}
        <div className="order-1 lg:order-2">
          <video autoPlay loop muted className="w-full object-cover">
            <source src="./videos/tech-meet-vision.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default TechMeetVision;
