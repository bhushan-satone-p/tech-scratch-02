import CounterCard from "../components/CounterCard";
import { motion } from "framer-motion";

const InnovationHub = () => {
  return (
    <section className="container py-12 max-auto">
      <div className="text-center mb-12 xl:mb-20">
        <motion.h2
          className="text-4xl sm:text-6xl mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          Innovation hub
        </motion.h2>
        <p className="text-xl text-(--text-color)">
          Our team delivers smart technology strategies and solutions,
          accelerating <br className="md:block hidden" /> business growth
          through advanced digital transformation.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="text-center bg-white/5 py-12 sm:py-24 rounded-4xl">
          <h6 className="text-2xl mb-2">Support Availability</h6>
          <div className="text-5xl sm:text-7xl text-(--primary-color)">
            <span>24/7</span>
          </div>
        </div>
        <CounterCard title="Expert Developers" endValue={20} unit="+" />
        <CounterCard title="Innovations" endValue={100} unit="%" />
        <CounterCard title="Platform Uptime" endValue={99.9} unit="%" />
      </div>
    </section>
  );
};

export default InnovationHub;
