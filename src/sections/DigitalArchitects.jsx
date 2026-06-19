import { motion } from "framer-motion";
import SliderComponent from "react-slick";
import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import AnimatedHeading from "../components/AnimatedHeading";

const Slider = SliderComponent.default || SliderComponent;

// ----- custom navigation arrows
const PrevArrow = ({ onClick }) => {
  return (
    <button
      className="absolute -top-10 right-14 z-20 -translate-y-1/2 w-12 h-12 rounded-full hover:shadow-lg hover:bg-(--primary-color) transition duration-300 flex items-center justify-center cursor-pointer border border-(--gray-color)"
      onClick={onClick}
    >
      <FaArrowLeft />
    </button>
  );
};

const NextArrow = ({ onClick }) => {
  return (
    <button
      className="absolute -top-10 right-0 z-20 -translate-y-1/2 w-12 h-12 rounded-full hover:shadow-lg hover:bg-(--primary-color) transition duration-300 flex items-center justify-center cursor-pointer border border-(--gray-color)"
      onClick={onClick}
    >
      <FaArrowRight />
    </button>
  );
};

const DigitalArchitects = ({ data }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTab, setIsTab] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTab(width >= 768 && width < 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: isMobile ? 1 : isTab ? 2 : 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // ----- times the cards to pop up one after another
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const headingTwo = [
    { text: "Digital architects creating " },
    { br: true, className: "md:block hidden" },
    { text: "smart systems" },
  ];

  return (
    <section className="py-12 container mx-auto relative">
      <div className="text-center mb-12">
        {/* <h2 className="text-3xl sm:text-5xl font-medium mb-2.5">
          Digital architects creating <br className="sm:block hidden" /> smart
          systems
        </h2> */}
        <AnimatedHeading
          textChunks={headingTwo}
          className="font-medium mb-2.5"
        />
        <p className="text-[#666] text-lg">
          Smart teams deliver advanced digital systems for{" "}
          <br className="sm:block hidden" /> future-ready business growth
          strategies.
        </p>
      </div>

      <div className="absolute">
        <img
          src="./images/digital-architects-ellipse-bg.png"
          alt="digital-architects-ellipse-bg"
          className="w-full object-cover"
        />
      </div>

      {/* ----- slider view for mobile tablet ----- */}
      <div className="lg:hidden block relative z-10 pt-10">
        <Slider
          key={isMobile ? "mobile" : isTab ? "tablet" : "desktop"}
          {...settings}
          className="slick-custom-wrapper gap-4"
        >
          {data?.map((items, idx) => (
            <div key={idx} className="px-2 pb-4">
              <div className="p-4 rounded-lg bg-white/10 hover:bg-white/15 transition-colors duration-300">
                <h5 className="text-base font-medium mb-3">{items?.label}</h5>
                <p className="text-(--text-color)">{items?.desc}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <motion.div
        className="lg:grid grid-cols-6 gap-10 relative z-10 hidden"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {data?.map((items, idx) => (
          <motion.div
            className={`${idx % 2 === 0 ? "mt-24" : ""}`}
            key={idx}
            variants={cardVariants}
            whileHover="hover" // ----- tells framer motion to use the hover variant
          >
            <div className="p-4 rounded-lg bg-white/10 backdrop-blur-2xl hover:bg-white/15 transition-colors duration-300">
              <h5 className="text-base font-medium mb-3">{items.label}</h5>
              <p className="text-(--text-color)">{items.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="relative">
        <img
          src="./images/digital-architects-bg.png"
          alt="digital-architects"
          className="absolute bottom-0"
        />
        <img src="./images/digital-architects.png" alt="digital-architects" />
      </div>
    </section>
  );
};

export default DigitalArchitects;
