import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { steps } from '../data/mockData';

const HowItWorks: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-[#0a1628] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: 'linear-gradient(90deg, #00C9FF22, #92FE9D22)' }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14 sm:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Comment ça marche</h2>
          <p className="text-white/60 max-w-xl mx-auto">Trois étapes pour sécuriser votre gestion des dates.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-6 relative">
          <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#007BFF] via-[#40E0D0] to-[#7B1FA2] opacity-30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="relative text-center md:text-left"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] text-white font-bold text-xl mb-6 shadow-lg shadow-[#007BFF]/30 mx-auto md:mx-0">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-white/60 text-sm sm:text-base leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
