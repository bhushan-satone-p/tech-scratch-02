import { useState, useEffect, useRef } from "react";
import SliderComponent from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedHeading from "../components/AnimatedHeading";

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Slider = SliderComponent.default || SliderComponent;

// Custom navigation arrows
const PrevArrow = ({ onClick }) => (
  <button
    className="absolute -top-10 right-14 z-20 -translate-y-1/2 w-12 h-12 rounded-full hover:shadow-lg hover:bg-(--primary-color) transition duration-300 flex items-center justify-center cursor-pointer border border-(--gray-color)"
    onClick={onClick}
  >
    <FaArrowLeft />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    className="absolute -top-10 right-0 z-20 -translate-y-1/2 w-12 h-12 rounded-full hover:shadow-lg hover:bg-(--primary-color) transition duration-300 flex items-center justify-center cursor-pointer border border-(--gray-color)"
    onClick={onClick}
  >
    <FaArrowRight />
  </button>
);

const DigitalArchitects = ({ data }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTab, setIsTab] = useState(false);

  // Refs for GSAP scoping and targeting
  const gridContainerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTab(width >= 768 && width < 1280);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ----- GSAP ScrollTrigger Stagger Animation -----
  useEffect(() => {
    // GSAP context ensures clean removal on unmount/re-render
    const ctx = gsap.context(() => {
      // Only run GSAP grid animation on desktop screens (lg breakpoint >= 1024px)
      if (window.innerWidth >= 1280 && cardsRef.current.length > 0) {
        gsap.fromTo(
          cardsRef.current,
          {
            y: 80,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            // duration: 1,
            ease: "power3.out",
            stagger: 0.16, // Stagger cards timing sequence
            scrollTrigger: {
              trigger: gridContainerRef.current,
              start: "top 50%",
              // markers: "false",
              // end: 'top -400px',
              toggleActions: "play none none none",
            },
          },
        );
      }
    }, gridContainerRef);

    return () => ctx.revert(); // Cleanup triggers and inline styles
  }, [data]);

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
        breakpoint: 1280,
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

  const headingTwo = [
    { text: "Digital architects creating " },
    { br: true, className: "md:block hidden" },
    { text: "smart systems" },
  ];

  return (
    <section className="py-12 max-w-326 mx-auto relative px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0 overflow-hidden">
      <div className="text-center mb-12">
        <AnimatedHeading
          textChunks={headingTwo}
          className="font-medium mb-2.5"
        />
        <p className="text-base font-light">
          Smart teams deliver advanced digital systems for{" "}
          <br className="sm:block hidden" /> future-ready business growth
          strategies.
        </p>
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none">
        <img
          src="./images/digital-architects-ellipse-bg.png"
          alt="digital-architects-ellipse-bg"
          className="w-full object-cover"
        />
      </div>

      {/* ----- Slider view for Mobile and Tablet (< 1024px) ----- */}
      <div className="xl:hidden block relative z-10 pt-10">
        <Slider
          key={isMobile ? "mobile" : isTab ? "tablet" : "desktop"}
          {...settings}
          className="slick-custom-wrapper gap-4"
        >
          {data?.map((items, idx) => (
            <div key={idx} className="px-2 pb-4">
              <div className="p-4 rounded-lg bg-white/10 hover:bg-white/15 transition-colors duration-300">
                <h5 className="text-lg sm:text-xl font-semibold mb-3">
                  {items?.label}
                </h5>
                <p className="text-base font-light">{items?.desc}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* ----- Grid view for Desktop (>= 1024px) with GSAP Stagger ----- */}
      <div
        ref={gridContainerRef}
        className="xl:grid grid-cols-6 gap-10 relative z-10 hidden"
      >
        {data?.map((items, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className={`group ${idx % 2 === 0 ? "mt-24" : ""}`}
          >
            <div className="p-4 rounded-lg bg-white/10 backdrop-blur-2xl hover:bg-white/15 transition-all duration-300 transform group-hover:-translate-y-2">
              <h5 className="text-lg sm:text-xl font-semibold mb-3">
                {items.label}
              </h5>
              <p className="text-base font-light">{items.desc}</p>
            </div>
          </div>
        ))}
      </div>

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
