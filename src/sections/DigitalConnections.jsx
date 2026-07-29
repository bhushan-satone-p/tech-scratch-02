import CommonButton from "../components/CommonButton";

const DigitalConnections = () => {
  return (
    <section className="mt-12 relative min-h-screen lg:h-screen w-full overflow-hidden flex justify-center items-center">
      {/* ----- ----- video background ----- ----- */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
      >
        <source src="./videos/digital-connections.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* ----- ----- dark overlay ----- ----- */}
      {/* <div className='absolute inset-0 bg-black/40 z-10' /> */}
      <img
        src="./images/digital-connections-bg-1.png"
        alt="digital-connections-bg"
        className="absolute top-0 w-full"
      />
      <img
        src="./images/digital-connections-bg-2.png"
        alt="digital-connections-bg"
        className="absolute bottom-0 w-full"
      />

      {/* ----- ----- content ----- ----- */}
      <div className="relative z-20 flex flex-col items-center text-center">
        <h2 className="text-3xl sm:text-5xl font-medium tracking-tight mb-5">
          Digital Connections <br /> Real Results
        </h2>
        <CommonButton text="Contact us" path="/contact-us" />
      </div>
    </section>
  );
};

export default DigitalConnections;
