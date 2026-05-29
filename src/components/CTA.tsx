import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CTA: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-16 sm:py-20 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #007BFF 0%, #7B1FA2 50%, #40E0D0 100%)' }}
      />
      <div className="absolute inset-0 bg-[#0a1628]/20" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
        >
          Prêt à piloter vos DLC ?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-white/90 text-base sm:text-lg mb-8 max-w-2xl mx-auto"
        >
          Rejoignez les magasins qui réduisent leur gaspillage et sécurisent leur conformité au quotidien.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-white text-[#007BFF] font-bold rounded-full shadow-xl"
          >
            Demander une démo
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors"
          >
            Nous contacter
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
