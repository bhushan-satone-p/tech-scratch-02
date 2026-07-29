import GlowLine from '../components/GlowLine';
import { useRef } from 'react';
import { useScroll, useSpring } from 'framer-motion';
import TimeLineRow from '../sections/TimeLineRow';
import { servicesData } from '../data/servicesData';

const Services = () => {
  const containerRef = useRef(null);

  // ----- track scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // ----- smooth out the scroll progress for the glow effect
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section className='py-12 max-w-360 px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0 mx-auto' ref={containerRef}>
      <div className='relative'>
        <div className='relative lg:flex justify-center inset-0 z-10 top-64 hidden'>
          <GlowLine scale={scaleY} />
        </div>
        <TimeLineRow data={servicesData} />
      </div>
    </section>
  );
};

export default Services;