import CommonButton from '../components/CommonButton';

const TechnologyUnlockingDigitalPotential = () => {
  return (
    <section className="min-h-screen lg:h-screen py-12 relative flex justify-center items-center px-6 sm:px-0">

      {/* ----- ----- video background ----- ----- */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
      >
        <source src="./videos/tech-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* ----- ----- dark overlay ----- ----- */}
      <img src='./images/technology-unlocking-bg.png' className='absolute w-full h-full object-cover' alt='technology-unlocking-bg' />

      {/* ----- ----- content ----- ----- */}
      <div className='relative z-20 flex flex-col items-center text-center'>
        <h2 className='text-3xl sm:text-5xl font-medium py-4 md:leading-16'>Building Digital Solutions <br /> That Drive Growth</h2>
        <p className='mb-6 text-base sm:text-lg'>We deliver high-performance web, mobile, IoT, cybersecurity, and API development services that help <br /> businesses innovate, scale, and stay competitive.</p>
        <CommonButton text='Contact us' path='/contact-us' />
      </div>
    </section>
  );
};

export default TechnologyUnlockingDigitalPotential;
