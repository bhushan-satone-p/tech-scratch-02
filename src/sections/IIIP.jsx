import FeatureCard from "../components/FeatureCard";
import AnimatedHeading from "../components/AnimatedHeading";

const IIIP = ({ data }) => {
  const headingTwo = [
    { text: "Innovation, Integration, Infinite" },
    { br: true, className: "md:block hidden" },
    { text: "Possibilities" },
  ];

  return (
    <section className="py-12 container mx-auto">
      <div className="max-w-5xl mx-auto">
        {/* <h2 className="text-3xl sm:text-5xl leading-10 sm:leading-14 text-center mb-16">
          Innovation, Integration, Infinite <br className='sm:block hidden' /> Possibilities
        </h2> */}
        <AnimatedHeading
          textChunks={headingTwo}
          className="leading-10 sm:leading-14 text-center mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data?.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IIIP;
