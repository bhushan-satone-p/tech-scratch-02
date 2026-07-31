import { faqData } from "../data/faqData";
import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import AnimatedHeading from "../components/AnimatedHeading";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const headingOne = [{ text: "Frequently asked questions" }];

  return (
    <section className="py-12">
      <div className="max-w-326 mx-auto items-center px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
        {/* <h1 className="text-center text-5xl mb-7">
          Frequently asked questions
        </h1> */}
        <AnimatedHeading textChunks={headingOne} className="text-center mb-7" />
        <p className="mb-6 text-base sm:text-lg text-center">Quick answers to frequently asked questions to help you get started with ease.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
          {/* ----- ----- Left Side (Questions List) ----- ----- */}
          <div className="flex flex-col gap-3">
            {faqData.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <div key={index} className="flex flex-col">
                  {/* Question Button */}
                  <button
                    onClick={() => setActiveIndex(index)}
                    className={`flex justify-between py-6 rounded-2xl transition-all duration-300 hover:bg-(--primary-color)/40 ${isOpen ? "bg-(--primary-color)/40 lg:rounded-2xl rounded-b-none" : "bg-white/10"} cursor-pointer px-7`}
                  >
                    <span className="text-white text-start text-base font-light">
                      {item.question}
                    </span>
                    <div
                      className={`rounded-full transition-transform w-7 h-7 duration-300 bg-(--secondary-color) ${isOpen ? "rotate-180" : ""} flex items-center justify-center`}
                    >
                      <MdKeyboardArrowDown className="text-black text-2xl" />
                    </div>
                  </button>

                  {/* Mobile View: Answer reveals right below the button (Hidden on LG screens and up) */}
                  {isOpen && (
                    <div className="block lg:hidden bg-[#566338] rounded-b-2xl p-6 border-t border-white/5 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-base text-white text-start font-light">
                        {item.answer}
                      </p>
                      <div className="flex justify-center">
                        {/* <img
                          src={`./images/svg/${item.image}.svg`}
                          alt="Illustration"
                          className="w-48 sm:w-64"
                        /> */}
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="inset-0 z-0 w-84 h-68 object-cover"
                        >
                          <source src="./videos/faq.mp4" type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ----- ----- Right Side (Desktop Only: Hidden below LG) ----- ----- */}
          <div className="hidden lg:flex bg-[#566338] rounded-3xl flex-col items-center justify-center text-center p-4 lg:p-10">
            {/* Key changes: Adding a unique key to the container forces React to re-trigger the animation when the index changes */}
            <div
              key={activeIndex}
              className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-500"
            >
              <p className="text-base text-white font-light">
                {faqData[activeIndex].answer}
              </p>
              <div className="flex justify-center">
                {/* <img
                  src={`./images/svg/${faqData[activeIndex].image}.svg`}
                  alt="Illustration"
                  className="w-80"
                /> */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="inset-0 z-0 w-84 h-68 object-cover"
                >
                  <source src="./videos/faq.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
