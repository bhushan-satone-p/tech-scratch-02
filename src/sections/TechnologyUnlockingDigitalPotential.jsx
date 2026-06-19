import CommonButton from '../components/CommonButton';
import HeadingButton from '../components/HeadingButton';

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
        <HeadingButton text='Intelligent systems powering business evolution' />
        <h2 className='text-3xl sm:text-5xl font-medium py-4 md:leading-16'>Technology unlocking <br /> digital potential</h2>
        <p className='mb-6 text-(--text-color)'>We provide advanced solutions and smart future-ready systems that <br /> empower continuous business transformation and growth</p>
        <CommonButton text='Contact us' path='/contact-us' />
      </div>
    </section>
  );
};

export default TechnologyUnlockingDigitalPotential;
